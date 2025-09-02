import { and, eq } from 'drizzle-orm'
import { isEmpty } from 'lodash-es'
import { parse } from 'valibot'

import { database } from '~~/server/database/drizzle'
import { tasks } from '~~/server/database/schema'
import {
    TaskSelectSchema,
    TaskUpdateSchema,
} from '~~/shared/utils/valibot/task-schema'
import { ClientIdSchema, IDParamSchema } from '~~/shared/utils/valibot/valibot'

export default defineEventHandler(async (event) => {
    const { user } = await requireUserSession(event)

    const query = await getValidatedQuery(event, (q) =>
        parse(ClientIdSchema, q),
    )
    const param = await getValidatedRouterParams(event, (params) =>
        parse(IDParamSchema, params),
    )
    const fields = await readValidatedBody(event, (body) =>
        parse(TaskUpdateSchema, body),
    )

    if (fields.userId && fields.userId !== user.id) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Not Authorized.',
        })
    }
    if (isEmpty(fields)) {
        throw createError({
            statusCode: 400,
            statusMessage: 'No fields to update',
        })
    }

    const [updatedTask] = await database
        .update(tasks)
        .set(fields)
        .where(and(eq(tasks.userId, user.id), eq(tasks.id, param.id)))
        .returning()

    useNitroApp().hooks.callHook(`tasks:sse:broadcast`, user.id, {
        action: 'update',
        payload: { id: param.id, fields },
        clientId: query.clientUUID,
    })

    const validatedTask = parse(TaskSelectSchema, updatedTask)
    return validatedTask
})
