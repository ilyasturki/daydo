import database from '@/server/db/database'
import { users, sessions } from '@/server/db/schema'
import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
    const body = await readBody(event)
    const { email } = body

    if (!email) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Email and password required to sign in',
        })
    }

    const fetchedUser = await database
        .select()
        .from(users)
        .where(eq(users.email, email))
    if (!fetchedUser.length) {
        throw createError({
            statusCode: 401,
            statusMessage: 'Invalid credentials. User does not exist',
        })
    }
    const user = fetchedUser[0]

    if (!user.isEmailVerified) {
        throw createError({
            statusCode: 401,
            statusMessage: "Email not verified, can't sign in",
        })
    }
    // if (!user.passwordHash) {
    //     throw createError({
    //         statusCode: 401,
    //         statusMessage:
    //             'Invalid credentials. You do not have a password. Sign in with email',
    //         data: {
    //             password: 'You do not have a password. Sign in with email',
    //         },
    //     })
    // }

    // const isValidPassword = await verifyPassword(password, user.passwordHash)
    // if (!isValidPassword) {
    //     throw createError({
    //         statusCode: 401,
    //         statusMessage: 'Invalid credentials. Password is incorrect',
    //     })
    // }

    const expirationDays = 90

    const sessionId = crypto.randomUUID()
    const expiresAt = Date.now() + 1000 * 60 * 60 * 24 * expirationDays

    await database
        .insert(sessions)
        .values({ id: sessionId, userId: user.id, expiresAt })

    setCookie(event, 'session', sessionId, {
        httpOnly: true,
        secure: true,
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * expirationDays,
    })

    return { message: 'Signed in successfully' }
})
