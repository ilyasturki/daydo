import { parse } from 'valibot'

export default defineEventHandler(async (event) => {
    const { user } = await requireUserSession(event)

    // SSE
    const query = await getValidatedQuery(event, (query) =>
        parse(TaskQuerySchema, query),
    )

    // New task added
    const rawBody = await readBody(event)
    // Force userId to be the same as the authenticated user
    const taskPayload = { ...rawBody, userId: user.id }
    const task = parse(TaskInsertSchema, taskPayload)

    if (task.userId !== user.id) {
        throw createError({
            statusCode: 403,
            statusMessage: 'Forbidden',
        })
    }

    const [insertedTask] = await useDB().insert(tasks).values(task).returning()
    const finalInsertedTask = nullToUndefined(insertedTask)

    useNitroApp().hooks.callHook(`tasks:sse:broadcast`, user.id, {
        action: 'add',
        payload: finalInsertedTask,
        clientId: query.clientUUID,
    })
    return { task: finalInsertedTask }
})
