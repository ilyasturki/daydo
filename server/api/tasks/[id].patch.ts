import database from '@/server/db/database'
import { tasks } from '@/server/db/schema'
import { and, eq } from 'drizzle-orm'
import { TaskUpdateSchema } from '~/server/db/valibot-schema'
import type { DBOperationStatus } from '~/server/types/database'
import * as v from 'valibot'

const UUIDSchema = v.pipe(v.string(), v.uuid('The UUID is badly formatted.'))
const QuerySchema = v.object({
    clientUUID: v.exactOptional(UUIDSchema),
})
const IDParamSchema = v.object({
    id: UUIDSchema,
})

export default defineEventHandler(async (event) => {
    const user = await getCurrentUser(event)

    const query = await getValidatedQuery(event, (query) =>
        v.parse(QuerySchema, query),
    )
    const param = await getValidatedRouterParams(event, (params) =>
        v.parse(IDParamSchema, params),
    )
    const fields = await readValidatedBody(event, (body) =>
        v.parse(TaskUpdateSchema, body),
    )

    const { success } = (await database
        .update(tasks)
        .set(fields)
        .where(
            and(eq(tasks.userId, user.id), eq(tasks.id, param.id)),
        )) as DBOperationStatus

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
