import database from '@/server/db/database'
import { users } from '@/server/db/schema'
import { eq } from 'drizzle-orm'
import { parse } from 'valibot'
import { EmailObjectSchema } from '~/shared/valibot/user-schema'

export default defineEventHandler(async (event) => {
    const { email } = await readValidatedBody(event, (body) => {
        return parse(EmailObjectSchema, body)
    })

    const fetchedUser = await database
        .select()
        .from(users)
        .where(eq(users.email, email))
    const user = fetchedUser[0]

    return { user }
})
