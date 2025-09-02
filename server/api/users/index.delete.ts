import { eq } from 'drizzle-orm'

import { database } from '~~/server/database/drizzle'
import { users } from '~~/server/database/schema'

export default defineEventHandler(async (event) => {
    const { user } = await requireUserSession(event)

    const cleared = await clearUserSession(event)

    const db = database
    await db.delete(users).where(eq(users.id, user.id))

    if (!cleared) {
        throw createError({
            statusCode: 500,
            statusMessage: 'Failed to clear session',
        })
    }
})
