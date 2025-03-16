import { parse } from 'valibot'

export default defineEventHandler(async (event) => {
    // TODO verifier que le user est déjà sign in

    const { email, password } = await readValidatedBody(event, (body) => {
        return parse(SignUpSchema, body)
    })

    const user = getSingle(
        await useDB().select().from(users).where(eq(users.email, email)),
    )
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
    const { success } = await useDB()
        .update(users)
        .set({ hashedPassword })
        .where(eq(users.id, user.id))
    if (!success) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Failed to set password',
        })
    }
})
