import { and, eq } from 'drizzle-orm'

import { database } from '~~/server/database/drizzle'
import { tasks } from '~~/server/database/schema'
import { requireActiveSession } from '~~/server/utils/auth/session'
import { requireTaskId } from '~~/server/utils/task'
import { useTaskSSE } from '~~/server/utils/task-sse'

export default defineEventHandler(async (event) => {
    const { user } = await requireActiveSession(event)
    const taskId = await requireTaskId(event)
    const taskSSE = await useTaskSSE(event, user.id)

    const [deleted] = await database
        .delete(tasks)
        .where(and(eq(tasks.id, taskId), eq(tasks.userId, user.id)))
        .returning({ id: tasks.id })

    if (deleted === undefined) {
        throw createError({
            statusCode: 404,
            statusMessage: 'Task not found',
        })
    }

    taskSSE.remove(deleted.id)

    setResponseStatus(event, 204)
})
