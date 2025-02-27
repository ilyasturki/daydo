import database from '@/server/db/database'
import { tasks } from '@/server/db/schema'
import { and, eq } from 'drizzle-orm'
import type { DBOperationStatus } from '~/server/types/database'

export default defineEventHandler(async (event) => {
    const idParam = getRouterParam(event, 'id')
    if (!idParam) {
        throw createError({
            statusCode: 400,
            statusMessage: 'ID parameter is missing',
        })
    }

    const user = await getCurrentUser(event)

    const { success } = (await database
        .delete(tasks)
        .where(
            and(eq(tasks.userId, user.id), eq(tasks.id, idParam)),
        )) as DBOperationStatus

    if (!success) {
        throw createError({
            statusCode: 500,
            statusMessage: 'Failed to delete task',
        })
    }

    broadcastEvent(user.id, {
        action: 'remove',
        payload: { id: idParam },
    })

    return { success: true }
})
