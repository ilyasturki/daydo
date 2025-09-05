import { parse } from 'valibot'

import { database } from '~~/server/database/drizzle'
import { tasks } from '~~/server/database/schema'
import { logger } from '~~/shared/utils/logger'
import {
    TaskInsertSchema,
    TaskSelectSchema,
} from '~~/shared/utils/valibot/task-schema'

export default defineEventHandler(async (event) => {
    const { user } = await requireUserSession(event)
    const clientId = await useServerClientId(event)

    const body = await readValidatedBody(event, (b) =>
        parse(TaskInsertSchema, b),
    )

    if (body.userId !== user.id) {
        logger.error('User ID mismatch')
    }

    const [task] = await database
        .insert(tasks)
        .values({
            ...body,
            userId: user.id,
        })
        .returning()

    if (task === undefined) {
        throw createError({
            statusCode: 500,
            statusMessage: 'Internal Server Error',
        })
    }

    useNitroApp().hooks.callHook(`tasks:sse:broadcast`, user.id, {
        action: 'add',
        payload: task,
        clientId,
    })

    const validatedTask = parse(TaskSelectSchema, task)
    return validatedTask
})
