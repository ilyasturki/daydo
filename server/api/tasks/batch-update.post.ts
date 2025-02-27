import database from '@/server/db/database'
import { tasks } from '@/server/db/schema'
import { and, eq } from 'drizzle-orm'
import { safeParse } from 'valibot'
import { TaskUpdateSchema } from '~/server/db/valibot-schema'
import * as v from 'valibot'
import type { BatchUpdateTasks } from '~/server/db/types'
import type { DBOperationStatus } from '~/server/types/database'

const TaskBatchUpdateSchema = v.array(
    TaskUpdateSchema,
    'The batch update must be an array of task updates.',
)

export default defineEventHandler(async (event) => {
    const user = await getCurrentUser(event)

    const batchUpdateData: BatchUpdateTasks = await readBody(event)
    const result = safeParse(TaskBatchUpdateSchema, batchUpdateData)
    if (!result.success) {
        throw createError({
            statusCode: 400,
            statusMessage:
                'Invalid request body type. ' + result.issues[0].message,
        })
    }

    for (const update of batchUpdateData) {
        const result = (await database
            .update(tasks)
            .set(update.fields)
            .where(
                and(eq(tasks.userId, user.id), eq(tasks.id, update.id)),
            )) as DBOperationStatus

        if (!result.success) {
            throw createError({
                statusCode: 401,
                statusMessage: "You don't have permission to update this task.",
            })
        }
    }

    broadcastEvent(user.id, {
        action: 'batch-update',
        payload: batchUpdateData,
    })

    return { success: true }
})
