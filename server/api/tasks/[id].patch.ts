import { and, eq } from 'drizzle-orm'
import { omit } from 'valibot'

import type { TaskSelect } from '~~/shared/types/database/task'
import { database } from '~~/server/database/drizzle'
import { tasks } from '~~/server/database/schema'
import { requireTask } from '~~/server/utils/task'
import { useTaskSSE } from '~~/server/utils/task-sse'
import { track } from '~~/server/utils/track'
import { parseBody } from '~~/server/utils/validate'
import { TaskUpdateSchema } from '~~/shared/utils/valibot/task-schema'

export default defineEventHandler(async (event): Promise<TaskSelect> => {
    const { user } = await requireUserSession(event)
    const previousTask = await requireTask(event, user.id)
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
        .where(and(eq(tasks.id, previousTask.id), eq(tasks.userId, user.id)))
        .returning()

    if (updatedTask === undefined) {
        throw createError({
            statusCode: 404,
            statusMessage: 'Task not found',
        })
    }

    taskSSE.update(updatedTask.id, fields)

    // The add button stores a blank row: a task is created once it gets a title.
    if (!previousTask.title && updatedTask.title) {
        track('task_created', user.id)
    }
    if (
        previousTask.status !== 'completed'
        && updatedTask.status === 'completed'
    ) {
        track('task_completed', user.id)
    }

    return updatedTask
})
