import { and, eq } from 'drizzle-orm'
import { parse } from 'valibot'

import { database } from '~~/server/database/drizzle'
import { tasks } from '~~/server/database/schema'
import {
    TaskIDSchema,
    TaskSelectSchema,
    TaskUpdateSchema,
} from '~~/shared/utils/valibot/task-schema'

export default defineEventHandler(async (event) => {
    const { user } = await requireUserSession(event)
    const clientId = await useServerClientId(event)

    const { id: taskId } = await getValidatedRouterParams(event, (params) =>
        parse(TaskIDSchema, params),
    )
    const fields = await readValidatedBody(event, (body) =>
        parse(TaskUpdateSchema, body),
    )

    const existingRecord = await database.query.tasks.findFirst({
        where: and(eq(tasks.id, taskId), eq(tasks.userId, user.id)),
    })
    if (existingRecord === undefined) {
        throw createError({
            statusCode: 404,
            statusMessage: 'Record not found',
        })
    }

    if (fields.userId !== undefined && fields.userId !== user.id) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Not Authorized.',
        })
    }
    const isEmpty = Object.keys(fields).length === 0
    if (isEmpty) {
        throw createError({
            statusCode: 400,
            statusMessage: 'No fields to update',
        })
    }

    const [updatedTask] = await database
        .update(tasks)
        .set(fields)
        .where(and(eq(tasks.userId, user.id), eq(tasks.id, taskId)))
        .returning()

    useNitroApp().hooks.callHook(`tasks:sse:broadcast`, user.id, {
        action: 'update',
        payload: { id: taskId, fields },
        clientId,
    })

    const validatedTask = parse(TaskSelectSchema, updatedTask)
    return validatedTask
})
