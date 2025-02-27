import database from '@/server/db/database'
import { tasks } from '@/server/db/schema'
import { and, eq } from 'drizzle-orm'
import { safeParse } from 'valibot'
import type { UpdateTask } from '~/server/db/types'
import { TaskUpdateSchema } from '~/server/db/valibot-schema'
import type { DBOperationStatus } from '~/server/types/database'
import * as v from 'valibot'

const QuerySchema = v.object({
    clientUUID: v.exactOptional(
        v.pipe(v.string(), v.uuid('The UUID is badly formatted.')),
    ),
})

export default defineEventHandler(async (event) => {
    const user = await getCurrentUser(event)

    const idParam = getRouterParam(event, 'id')
    if (!idParam) {
        throw createError({
            statusCode: 400,
            statusMessage: 'ID parameter is missing',
        })
    }

    const queryResult = await getValidatedQuery(event, (query) =>
        v.parse(QuerySchema, query),
    )

    const updateData = await readBody<UpdateTask>(event)
    const result = safeParse(TaskUpdateSchema, updateData)
    if (!result.success) {
        throw createError({
            statusCode: 400,
            statusMessage:
                'Invalid request body type. ' + result.issues[0].message,
        })
    }

    const { success } = (await database
        .update(tasks)
        .set(updateData)
        .where(
            and(eq(tasks.userId, user.id), eq(tasks.id, idParam)),
        )) as DBOperationStatus

    if (!success) {
        throw createError({
            statusCode: 500,
            statusMessage: 'Failed to update task',
        })
    }

    broadcastEvent(user.id, {
        action: 'update',
        payload: updateData,
        clientId: queryResult.clientUUID,
    })

    return { success: true }
})
