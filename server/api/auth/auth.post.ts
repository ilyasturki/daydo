import database from '@/server/db/database'
import nodemailer from 'nodemailer'
import { users, verificationTokens } from '@/server/db/schema'
import { eq } from 'drizzle-orm'

enum AuthType {
    SignIn,
    SignUp,
}

export default defineEventHandler(async (event) => {
    const body = await readBody(event)
    const { email } = body

    if (!email) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Email is required for authentication',
        })
    }

    const fetchedUser = await database
        .select()
        .from(users)
        .where(eq(users.email, email))
    const userExist = fetchedUser.length > 0
    let user = fetchedUser[0]
    console.assert(
        fetchedUser.length <= 1,
        'Two users have the same email',
        fetchedUser,
    )

    if (userExist && user.isEmailVerified) {
        setResponseStatus(event, 202)
        return { message: 'User already exist', type: AuthType.SignIn }
    }

    // Generate a unique verification token
    const verificationToken = crypto.randomUUID()
    const expirationHours = 2
    const expiresAt = Date.now() + 1000 * 60 * 60 * expirationHours

    if (!userExist) {
        // Create a new user
        const newUser = {
            email,
            isEmailVerified: false,
            createdAt: Date.now(),
        }
        const result = await database.insert(users).values(newUser).returning()
        user = result[0]
    }

    console.log('User', user)

    // Store token in the database
    await database.insert(verificationTokens).values({
        userId: user.id,
        token: verificationToken,
        expiresAt,
    })

    // Create a transporter with your SMTP server credentials
    const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: 465,
        secure: true,
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASSWORD,
        },
    })

    // Email verification link
    const url = getRequestURL(event)
    const verificationUrl = `${url.origin}/verify-email?token=${verificationToken}`

    // Send email
    await transporter.sendMail({
        from: `Dailine <${process.env.SMTP_FROM}>`,
        to: email,
        subject: 'Verify Your Email',
        html: `<p>Click the link below to verify your email to complete the registration process:</p>
           <a href="${verificationUrl}">${verificationUrl}</a>
           <p>This link will expire in ${expirationHours} hours.</p>`,
    })

    setResponseStatus(event, 201)
    return { message: 'Verification email sent', type: AuthType.SignUp }
})
