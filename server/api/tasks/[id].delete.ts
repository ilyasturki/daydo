import { parse } from 'valibot'

export default defineEventHandler(async (event) => {
    const { user } = await requireUserSession(event)

    // SSE
    const query = await getValidatedQuery(event, (query) =>
        parse(TaskQuerySchema, query),
    )

    const param = await getValidatedRouterParams(event, (params) =>
        parse(IDParamSchema, params),
    )

    const { success } = await useDB()
        .delete(tasks)
        .where(and(eq(tasks.userId, user.id), eq(tasks.id, param.id)))
    if (!success) {
        throw createError({
            statusCode: 500,
            statusMessage: 'Server error',
        })
    }

    useNitroApp().hooks.callHook(`tasks:sse:broadcast`, user.id, {
        action: 'remove',
        payload: param.id,
        clientId: query.clientUUID,
    })

    return { id: param.id }
})
