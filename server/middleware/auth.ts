import database from '../db/database'
import { users } from '../db/schema'
import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
    //  Allow open routes
    const authPrefixes = ['/api/auth/auth', '/api/auth/verify']
    if (authPrefixes.some((prefix) => event.path.startsWith(prefix))) {
        return
    }

    const session = await getUserSession(event)
    if (!session) {
        throw createError({
            statusCode: 401,
            statusMessage: 'Unauthorized. User not authenticated',
        })
    }

    const userRecord = await database
        .select()
        .from(users)
        .where(eq(users.id, session.userId))
        .get()
    if (!userRecord) {
        throw createError({
            statusCode: 401,
            statusMessage: 'Unauthorized. User not found',
        })
    }

    event.context.user = userRecord
})
