import { parse } from 'valibot'

export default defineEventHandler(async (event) => {
    const session = await getUserSession(event)
    logger.log('session', session)

    const { email } = await readValidatedBody(event, (body) => {
        return parse(AuthSchema, body)
    })
    const user = await fetchOrCreateUser(email)

    const { token, expiration } = await generateVerificationToken(user.id)
    await sendVerificationTokenByMail(email, token, expiration)

    return { userId: user.id }
})

async function fetchOrCreateUser(email: string) {
    const fetchedUser = await useDB()
        .select()
        .from(users)
        .where(eq(users.email, email))
    const user = fetchedUser[0]

    // Return the user if it exists
    if (user) return user

    // Create a new user if it does not exist
    const result = await useDB()
        .insert(users)
        .values({
            email,
        })
        .returning()
    const newUser = result[0]
    return newUser
}
