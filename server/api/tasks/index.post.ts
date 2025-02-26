import database from '@/server/db/database'
import { tasks } from '@/server/db/schema'
import { safeParse } from 'valibot'
import { InsertTask } from '~/server/db/types'
import { TaskInsertSchema } from '~/server/db/valibot-schema'

export default defineEventHandler(async (event) => {
    const user = await getCurrentUser(event)
    const insertTask = await readBody<InsertTask>(event)
    const fullInsertTask = {
        ...insertTask,
        userId: user.id,
    }

    const result = safeParse(TaskInsertSchema, fullInsertTask)
    if (!result.success) {
        throw createError({
            statusCode: 400,
            statusMessage:
                'Invalid request body type. ' + result.issues[0].message,
        })
    }

    // as any because it only seems to accept arrays and not objects
    const { success } = await database.insert(tasks).values(fullInsertTask)

    if (!success) {
        throw createError({
            statusCode: 500,
            statusMessage: 'Failed to create task',
        })
    }

    broadcastEvent(user.id, {
        action: 'add',
        payload: insertTask,
    })

    return { success: true }
})
