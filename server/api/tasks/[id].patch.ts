import { and, eq } from 'drizzle-orm'
import { omit } from 'valibot'

import type { TaskSelect } from '~~/shared/types/database/task'
import { database } from '~~/server/database/drizzle'
import { tasks } from '~~/server/database/schema'
import { requireActiveSession } from '~~/server/utils/auth/session'
import { requireTaskId } from '~~/server/utils/task'
import { useTaskSSE } from '~~/server/utils/task-sse'
import { track } from '~~/server/utils/track'
import { parseBody } from '~~/server/utils/validate'
import { TaskUpdateSchema } from '~~/shared/utils/valibot/task-schema'

export default defineEventHandler(async (event): Promise<TaskSelect> => {
    const { user } = await requireActiveSession(event)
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

    // One sync step, so overlapping keystroke PATCHes can't both see a blank title.
    const { previousTask, updatedTask } = database.transaction((tx) => {
        const where = and(eq(tasks.id, taskId), eq(tasks.userId, user.id))
        return {
            previousTask: tx.query.tasks.findFirst({ where }).sync(),
            updatedTask: tx
                .update(tasks)
                .set(fields)
                .where(where)
                .returning()
                .get(),
        }
    })

    if (previousTask === undefined || updatedTask === undefined) {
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
