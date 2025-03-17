import { parse } from 'valibot'

export default defineEventHandler(async (event) => {
    const { email } = await getValidatedRouterParams(event, (params) =>
        parse(AuthSchema, params),
    )

    const user = getSingle(
        await useDB().select().from(users).where(eq(users.email, email)),
    )

    return {
        canSignIn:
            user !== undefined && user.isEmailVerified && !!user.hashedPassword,
    }
})
