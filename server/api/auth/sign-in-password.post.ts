import { parse } from 'valibot'

export default defineEventHandler(async (event) => {
    const { email, password } = await readValidatedBody(event, (body) => {
        return parse(SignInSchema, body)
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
    if (!user.hashedPassword) {
        throw createError({
            statusCode: 400,
            statusMessage: 'User does not have a password',
        })
    }

    const isPasswordOk = await verifyPassword(user.hashedPassword, password)
    if (!isPasswordOk) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Incorrect password',
        })
    }

    await signIn(event, user.id)
})
