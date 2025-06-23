import { parse } from 'valibot'

export default defineEventHandler(async (event) => {
    const { user } = await requireUserSession(event)

    const query = await getValidatedQuery(event, (query) =>
        parse(TaskQuerySchema, query),
    )
    const batchUpdateData = await readValidatedBody(event, (body) =>
        parse(TaskBatchUpdateSchema, body),
    )

    for (const updateData of batchUpdateData) {
        if (updateData.fields.userId && updateData.fields.userId !== user.id) {
            throw createError({
                statusCode: 400,
                statusMessage:
                    'Not Authorized. You can only update tasks for yourself.',
            })
        }

        const { success } = await useDB()
            .update(tasks)
            .set(updateData.fields)
            .where(and(eq(tasks.userId, user.id), eq(tasks.id, updateData.id)))
        if (!success) {
            throw createError({
                statusCode: 500,
                statusMessage: 'Failed to update task',
            })
        }
    }

    useNitroApp().hooks.callHook(`tasks:sse:broadcast`, user.id, {
        action: 'batch-update',
        payload: batchUpdateData,
        clientId: query.clientUUID,
    })
})
