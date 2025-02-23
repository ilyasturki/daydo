import database from '@/server/db/database'
import { TaskInsertSchema, tasks } from '@/server/db/schema'
import { and, eq } from 'drizzle-orm'
import { safeParse } from 'valibot'

export default defineEventHandler(async (event) => {
    const user = await getCurrentUser(event)

    const idParam = getRouterParam(event, 'id')
    if (!idParam) {
        throw createError({
            statusCode: 400,
            statusMessage: 'ID parameter is missing',
        })
    }

    const updateData = await readBody(event)
    const result = safeParse(TaskInsertSchema, updateData)
    if (!result.success) {
        throw createError({
            statusCode: 400,
            statusMessage:
                'Invalid request body type. ' + result.issues[0].message,
        })
    }

    return await database
        .update(tasks)
        .set(updateData)
        .where(and(eq(tasks.userId, user.id), eq(tasks.id, idParam)))
})
