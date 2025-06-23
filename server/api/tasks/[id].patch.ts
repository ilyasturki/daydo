import { isEmpty } from 'lodash-es'
import { parse } from 'valibot'

export default defineEventHandler(async (event) => {
    const { user } = await requireUserSession(event)

    const query = await getValidatedQuery(event, (query) =>
        parse(TaskQuerySchema, query),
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
            statusMessage:
                'Not Authorized. You can only update tasks for yourself.',
        })
    }

    if (isEmpty(fields)) {
        throw createError({
            statusCode: 400,
            statusMessage: 'No fields to update',
        })
    }

    const { success } = await useDB()
        .update(tasks)
        .set(fields)
        .where(and(eq(tasks.userId, user.id), eq(tasks.id, param.id)))
    if (!success) {
        throw createError({
            statusCode: 500,
            statusMessage: 'Failed to update task',
        })
    }

    const payload = { id: param.id, fields }
    useNitroApp().hooks.callHook(`tasks:sse:broadcast`, user.id, {
        action: 'update',
        payload,
        clientId: query.clientUUID,
    })

    return payload
})
