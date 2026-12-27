import { eq } from 'drizzle-orm'

import { database } from '~~/server/database/drizzle'
import { users } from '~~/server/database/schema'
import { requireActiveSession } from '~~/server/utils/auth/session'

export default defineEventHandler(async (event) => {
    const { user } = await requireActiveSession(event)

    const cleared = await clearUserSession(event)

    await database.delete(users).where(eq(users.id, user.id))

    if (!cleared) {
        throw createError({
            statusCode: 500,
            statusMessage: 'Failed to clear session',
        })
    }
})
