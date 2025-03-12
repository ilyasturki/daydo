import database from '@/server/db/database'
import { users } from '@/server/db/schema'
import { eq } from 'drizzle-orm'
import { parse } from 'valibot'
import { SignInSchema } from '@/shared/valibot/user-schema'

export default defineEventHandler(async (event) => {
    const { email, password } = await readValidatedBody(event, (body) => {
        return parse(SignInSchema, body)
    })

    const fetchedUser = await database
        .select()
        .from(users)
        .where(eq(users.email, email))
    const user = fetchedUser.length > 0 ? fetchedUser[0] : undefined
    if (!user) {
        throw createError({
            statusCode: 400,
            statusMessage: 'User does not exist',
        })
    }
    if (!user.isEmailVerified) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Email is not verified',
        })
    }
    if (user.hashedPassword) {
        throw createError({
            statusCode: 400,
            statusMessage: 'User already has a password',
        })
    }

    const hashedPassword = await hashPassword(password)
    const { success } = await database
        .update(users)
        .set({ hashedPassword })
        .where(eq(users.id, user.id))
    if (!success) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Failed to set password',
        })
    }

    await signIn(event, user.id)
})
