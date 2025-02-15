import database from '@/server/db/database'
import { users } from '@/server/db/schema'
import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
    const body = await readBody(event)
    const { email, password } = body

    if (!email || !password) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Email and password required to sign up',
        })
    }

    const existingUser = await database
        .select()
        .from(users)
        .where(eq(users.email, email))
    if (existingUser.length) {
        throw createError({
            statusCode: 400,
            statusMessage: 'User already exists, email already taken',
        })
    }

    // TODO send email verification link

    const passwordHash = await hashPassword(password)

    await database.insert(users).values({ email, passwordHash })

    return { message: `User '${email}' registered successfully` }
})
