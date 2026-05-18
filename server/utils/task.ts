import type { H3Event } from 'h3'
import type { TaskSelect } from '~~/shared/types/database/task'

import { and, eq } from 'drizzle-orm'

import { database } from '~~/server/database/drizzle'
import { tasks } from '~~/server/database/schema'
import { parseParams } from '~~/server/utils/validate'
import { TaskIDSchema } from '~~/shared/utils/valibot/task-schema'

export async function requireTaskId(event: H3Event): Promise<string> {
    const { id } = await parseParams(event, TaskIDSchema)
    return id
}

export async function requireTask(
    event: H3Event,
    userId: string,
): Promise<TaskSelect> {
    const taskId = await requireTaskId(event)
    const task = await database.query.tasks.findFirst({
        where: and(eq(tasks.id, taskId), eq(tasks.userId, userId)),
    })

    if (task === undefined) {
        throw createError({
            statusCode: 404,
            statusMessage: 'Task not found',
        })
    }

    return task
}
