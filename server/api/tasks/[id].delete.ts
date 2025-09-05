import { and, eq } from 'drizzle-orm'
import { parse, pick } from 'valibot'

import { database } from '~~/server/database/drizzle'
import { tasks } from '~~/server/database/schema'
import { TaskSelectSchema } from '~~/shared/utils/valibot/task-schema'

const IDSchema = pick(TaskSelectSchema, ['id'])

export default defineEventHandler(async (event) => {
    const { user } = await requireUserSession(event)
    const clientId = await useServerClientId(event)

    const { id: taskId } = await getValidatedRouterParams(event, (params) =>
        parse(IDSchema, params),
    )

    // Check if record exists and belongs to user
    const existingRecord = await database.query.tasks.findFirst({
        where: and(eq(tasks.id, taskId), eq(tasks.userId, user.id)),
    })
    if (existingRecord === undefined) {
        throw createError({
            statusCode: 404,
            statusMessage: 'Record not found',
        })
    }

    const [deletedTask] = await database
        .delete(tasks)
        .where(and(eq(tasks.userId, user.id), eq(tasks.id, taskId)))
        .returning()

    useNitroApp().hooks.callHook(`tasks:sse:broadcast`, user.id, {
        action: 'remove',
        payload: { id: taskId },
        clientId,
    })

    const validatedTask = parse(TaskSelectSchema, deletedTask)
    return validatedTask
})
