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

    await useDB()
        .delete(tasks)
        .where(and(eq(tasks.userId, user.id), eq(tasks.id, param.id)))

    useNitroApp().hooks.callHook(`tasks:sse:broadcast`, user.id, {
        action: 'remove',
        payload: param.id,
        clientId: query.clientUUID,
    })

    return { id: param.id }
})
