import { parse } from 'valibot'

export default defineEventHandler(async (event) => {
    const { user } = await requireUserSession(event)

    const { password } = await readValidatedBody(event, (body) => {
        return parse(CreatePasswordSchema, body)
    })

    const userDb = getSingle(
        await useDB().select().from(users).where(eq(users.id, user.id)),
    )
    if (!userDb) {
        throw createError({
            statusCode: 500,
            statusMessage: 'Cannot find user in database',
        })
    }
    if (!userDb.isEmailVerified) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Email is not verified',
        })
    }
    if (userDb.hashedPassword) {
        throw createError({
            statusCode: 400,
            statusMessage: 'User already has a password',
        })
    }

    const hashedPassword = await hashPassword(password)
    const { success } = await useDB()
        .update(users)
        .set({ hashedPassword })
        .where(eq(users.id, userDb.id))
    if (!success) {
        throw createError({
            statusCode: 500,
            statusMessage: 'Failed to set password',
        })
    }
})
