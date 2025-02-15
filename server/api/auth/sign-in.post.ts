import database from '@/server/db/database'
import { users, sessions } from '@/server/db/schema'
import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
    const body = await readBody(event)
    const { email, password } = body

    if (!email || !password) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Email and password required to sign in',
        })
    }

    const user = await database
        .select()
        .from(users)
        .where(eq(users.email, email))
    if (!user.length) {
        throw createError({
            statusCode: 401,
            statusMessage: 'Invalid credentials. User does not exist',
        })
    }

    const isValidPassword = await verifyPassword(password, user[0].passwordHash)
    if (!isValidPassword) {
        throw createError({
            statusCode: 401,
            statusMessage: 'Invalid credentials. Password is incorrect',
        })
    }

    const expirationDays = 90

    const sessionId = crypto.randomUUID()
    const expiresAt = Date.now() + 1000 * 60 * 60 * 24 * expirationDays

    await database
        .insert(sessions)
        .values({ id: sessionId, userId: user[0].id, expiresAt })

    setCookie(event, 'session', sessionId, {
        httpOnly: true,
        secure: true,
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * expirationDays,
    })

    return { message: 'Login successful' }
})
