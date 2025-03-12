import { parse } from 'valibot'

export default defineEventHandler(async (event) => {
    const { email } = await getValidatedRouterParams(event, (params) =>
        parse(AuthSchema, params),
    )

    const fetchedUser = await useDB()
        .select()
        .from(users)
        .where(eq(users.email, email))
    const user = fetchedUser.length > 0 ? fetchedUser[0] : undefined

    return { user: user }
})
