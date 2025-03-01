import database from '@/server/db/database'
import { tasks } from '@/server/db/schema'
import { and, eq } from 'drizzle-orm'
import { parse } from 'valibot'
import { IDParamSchema, QuerySchema } from '~/shared/valibot/utils'

export default defineEventHandler(async (event) => {
    const user = await getCurrentUser(event)

    const query = await getValidatedQuery(event, (query) =>
        parse(QuerySchema, query),
    )
    const param = await getValidatedRouterParams(event, (params) =>
        parse(IDParamSchema, params),
    )

    const { success } = await database
        .delete(tasks)
        .where(and(eq(tasks.userId, user.id), eq(tasks.id, param.id)))
    if (!success) {
        throw createError({
            statusCode: 500,
            statusMessage: 'Failed to delete task',
        })
    }

    broadcastEvent(user.id, {
        action: 'remove',
        payload: { id: param.id },
        clientId: query.clientUUID,
    })

    return { success: true }
})
