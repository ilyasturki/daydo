import database from '@/server/db/database'
import { tasks } from '@/server/db/schema'
import { and, eq } from 'drizzle-orm'
import { parse } from 'valibot'
import { TaskUpdateSchema } from '~/shared/valibot/task-schema'
import { IDParamSchema, QuerySchema } from '~/shared/valibot/utils'

export default defineEventHandler(async (event) => {
    const user = await getCurrentUser(event)

    const query = await getValidatedQuery(event, (query) =>
        parse(QuerySchema, query),
    )
    const param = await getValidatedRouterParams(event, (params) =>
        parse(IDParamSchema, params),
    )
    const fields = await readValidatedBody(event, (body) =>
        parse(TaskUpdateSchema, body),
    )

    const { success } = await database
        .update(tasks)
        .set(fields)
        .where(and(eq(tasks.userId, user.id), eq(tasks.id, param.id)))
    if (!success) {
        throw createError({
            statusCode: 500,
            statusMessage: 'Failed to update task',
        })
    }

    broadcastEvent(user.id, {
        action: 'update',
        payload: fields,
        clientId: query.clientUUID,
    })

    return { success: true }
})
