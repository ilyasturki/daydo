import database from '@/server/db/database'
import { users, verificationTokens } from '@/server/db/schema'
import { eq } from 'drizzle-orm'
import { Temporal } from 'temporal-polyfill'

async function fetchOrCreateUser(email: string) {
    const fetchedUser = await database
        .select()
        .from(users)
        .where(eq(users.email, email))
    const user = fetchedUser[0]

    console.assert(
        fetchedUser.length <= 1,
        'Two or more users have the same email',
        fetchedUser,
    )

    // Return the user if it exists
    if (user) return user

    // Create a new user if it does not exist
    const result = await database
        .insert(users)
        .values({
            email,
        })
        .returning()
    const newUser = result[0]
    return newUser
}

// Generate a unique verification token
async function generateVerificationToken(
    userId: string,
    expirationHours: number,
) {
    const verificationToken = crypto.randomUUID()

    const expiresAtTemporal = Temporal.Now.instant().add({
        hours: expirationHours,
    })
    const expiresAt = new Date(expiresAtTemporal.epochMilliseconds)

    // Store token in the database
    await database.insert(verificationTokens).values({
        userId: userId,
        token: verificationToken,
        expiresAt,
    })

    return verificationToken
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

    const user = await fetchOrCreateUser(email)

    const expirationHours = 2
    const verificationToken = await generateVerificationToken(
        user.id,
        expirationHours,
    )

    const url = getRequestURL(event)
    await sendVerificationMail(
        url.origin,
        email,
        verificationToken,
        expirationHours,
    )

    return { message: 'Verification email sent' }
})
