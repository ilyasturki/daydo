import { parse } from 'valibot'

import { database } from '~~/server/database/drizzle'
import { tasks } from '~~/server/database/schema'
import {
    TaskInsertSchema,
    TaskSelectSchema,
} from '~~/shared/utils/valibot/task-schema'
import { ClientIdSchema } from '~~/shared/utils/valibot/valibot'

export default defineEventHandler(async (event) => {
    const { user } = await requireUserSession(event)
    const query = await getValidatedQuery(event, (q) =>
        parse(ClientIdSchema, q),
    )

    // New task added
    const rawBody = await readBody(event)
    // Force userId to be the same as the authenticated user
    const taskPayload = { ...rawBody, userId: user.id }
    const task = parse(TaskInsertSchema, taskPayload)

    if (task.userId !== user.id) {
        throw createError({
            statusCode: 403,
            statusMessage: 'Not Authorized',
        })
    }
    const [insertedTask] = await database.insert(tasks).values(task).returning()

    if (insertedTask === undefined) {
        throw createError({
            statusCode: 500,
            statusMessage: 'Internal Server Error',
        })
    }

    useNitroApp().hooks.callHook(`tasks:sse:broadcast`, user.id, {
        action: 'add',
        payload: insertedTask,
        clientId: query.clientUUID,
    })

    const validatedTask = parse(TaskSelectSchema, insertedTask)
    return validatedTask
})
