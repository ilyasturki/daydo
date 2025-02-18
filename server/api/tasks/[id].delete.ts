import database from '@/server/db/database'
import { tasks } from '@/server/db/schema'
import { and, eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
    const idParam = getRouterParam(event, 'id')
    if (!idParam) {
        throw createError({
            statusCode: 400,
            statusMessage: 'ID parameter is missing',
        })
    }

    const user = await getCurrentUser(event)

    return await database
        .delete(tasks)
        .where(and(eq(tasks.userId, user.id), eq(tasks.id, idParam)))
})
