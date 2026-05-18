import type { TaskSelect } from '~~/shared/types/database/task'

import { and, eq } from 'drizzle-orm'
import { omit } from 'valibot'

import { database } from '~~/server/database/drizzle'
import { tasks } from '~~/server/database/schema'
import { useTaskSSE } from '~~/server/utils/task-sse'
import { requireTaskId } from '~~/server/utils/task'
import { parseBody } from '~~/server/utils/validate'
import { TaskUpdateSchema } from '~~/shared/utils/valibot/task-schema'

export default defineEventHandler(async (event): Promise<TaskSelect> => {
    const { user } = await requireUserSession(event)
    const taskId = await requireTaskId(event)
    const taskSSE = await useTaskSSE(event, user.id)

    const fields = await parseBody(
        event,
        omit(TaskUpdateSchema, ['id', 'userId', 'createdAt']),
    )

    if (Object.keys(fields).length === 0) {
        throw createError({
            statusCode: 400,
            statusMessage: 'No fields to update',
        })
    }

    const [updatedTask] = await database
        .update(tasks)
        .set(fields)
        .where(and(eq(tasks.id, taskId), eq(tasks.userId, user.id)))
        .returning()

    if (updatedTask === undefined) {
        throw createError({
            statusCode: 404,
            statusMessage: 'Task not found',
        })
    }

    taskSSE.update(updatedTask.id, fields)

    return updatedTask
})
