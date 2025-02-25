import database from '@/server/db/database'
import { tasks } from '@/server/db/schema'
import { and, eq } from 'drizzle-orm'
import { safeParse } from 'valibot'
import { TaskUpdateSchema } from '~/server/db/valibot-schema'
import * as v from 'valibot'
import { BatchUpdateTasks } from '~/server/db/types'

const TaskBatchUpdateSchema = v.array(
    TaskUpdateSchema,
    'The batch update must be an array of task updates.',
)

export default defineEventHandler(async (event) => {
    const user = await getCurrentUser(event)

    const batchUpdateData: BatchUpdateTasks = await readBody(event)
    const result = safeParse(TaskBatchUpdateSchema, batchUpdateData)
    if (!result.success) {
        console.error(result.issues)
        throw createError({
            statusCode: 400,
            statusMessage:
                'Invalid request body type. ' + result.issues[0].message,
        })
    }

    for (const update of batchUpdateData) {
        await database
            .update(tasks)
            .set(update.taskData)
            .where(and(eq(tasks.userId, user.id), eq(tasks.id, update.id)))
    }
})
