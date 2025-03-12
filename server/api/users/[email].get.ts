import database from '@/server/db/database'
import { users } from '@/server/db/schema'
import { eq } from 'drizzle-orm'
import { parse } from 'valibot'
import { AuthSchema } from '~/shared/valibot/user-schema'

export default defineEventHandler(async (event) => {
    const { email } = await getValidatedRouterParams(event, (params) => {
        logger.debug('params', params)
        return parse(AuthSchema, params)
    })

    const fetchedUser = await database
        .select()
        .from(users)
        .where(eq(users.email, email))
    const user = fetchedUser.length > 0 ? fetchedUser[0] : undefined

    return { user: user }
})
