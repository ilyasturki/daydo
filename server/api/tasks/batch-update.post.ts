import * as v from 'valibot'

export default defineEventHandler(async (event) => {
    const user = await getCurrentUser(event)

    const query = await getValidatedQuery(event, (query) =>
        v.parse(QuerySchema, query),
    )
    const batchUpdateData = await readValidatedBody(event, (body) =>
        v.parse(TaskBatchUpdateSchema, body),
    )

    for (const updateData of batchUpdateData) {
        const result = await useDB()
            .update(tasks)
            .set(updateData.fields)
            .where(and(eq(tasks.userId, user.id), eq(tasks.id, updateData.id)))
        if (!result.success) {
            throw createError({
                statusCode: 401,
                statusMessage: "You don't have permission to update this task.",
            })
        }
    }

    broadcastEvent(user.id, {
        action: 'batch-update',
        payload: batchUpdateData,
        clientId: query.clientUUID,
    })

    return { success: true }
})
