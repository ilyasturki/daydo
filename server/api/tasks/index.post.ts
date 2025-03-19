import { parse } from 'valibot'

export default defineEventHandler(async (event) => {
    const { user } = await requireUserSession(event)

    const query = await getValidatedQuery(event, (query) =>
        parse(TaskQuerySchema, query),
    )
    const task = await readValidatedBody(event, (body) => {
        const bodyObj = body as Record<string, unknown>
        bodyObj.userId = user.id
        return parse(TaskInsertSchema, bodyObj)
    })

    if (task.userId !== user.id) {
        throw createError({
            statusCode: 400,
            statusMessage:
                'Not Authorized. You can only create tasks for yourself.',
        })
    }

    const { success } = await useDB().insert(tasks).values(task)
    if (!success) {
        throw createError({
            statusCode: 500,
            statusMessage: 'Failed to create task',
        })
    }

    broadcastEvent(user.id, {
        action: 'add',
        payload: task,
        clientId: query.clientUUID,
    })

    return { success: true }
})
