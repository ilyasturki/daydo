import { users } from '@/server/database/schema'
import { eq } from 'drizzle-orm'
import { parse } from 'valibot'

export default defineEventHandler(async (event) => {
    const { email } = await readValidatedBody(event, (body) => {
        return parse(AuthSchema, body)
    })

    const fetchedUser = await useDB()
        .select()
        .from(users)
        .where(eq(users.email, email))
    const user = fetchedUser[0]

    return { user }
})
