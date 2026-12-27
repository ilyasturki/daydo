import { omit } from 'valibot'

import type { TaskSelect } from '~~/shared/types/database/task'
import { database } from '~~/server/database/drizzle'
import { tasks } from '~~/server/database/schema'
import { requireActiveSession } from '~~/server/utils/auth/session'
import { useTaskSSE } from '~~/server/utils/task-sse'
import { parseBody } from '~~/server/utils/validate'
import { TaskInsertSchema } from '~~/shared/utils/valibot/task-schema'

export default defineEventHandler(async (event): Promise<TaskSelect> => {
    const { user } = await requireActiveSession(event)
    const taskSSE = await useTaskSSE(event, user.id)

    const task = await parseBody(event, omit(TaskInsertSchema, ['userId']))

    const [newTask] = await database
        .insert(tasks)
        .values({ ...task, userId: user.id })
        .returning()

    if (newTask === undefined) {
        throw createError({
            statusCode: 500,
            statusMessage: 'Failed to create task',
        })
    }

    taskSSE.add(newTask)

    return newTask
})
