import database from '@/server/db/database'
import { tasks } from '@/server/db/schema'
import { parse } from 'valibot'
import { TaskInsertSchema } from '~/server/db/valibot-schema'

export default defineEventHandler(async (event) => {
    const user = await getCurrentUser(event)

    const query = await getValidatedQuery(event, (query) =>
        parse(QuerySchema, query),
    )
    const task = await readValidatedBody(event, (body) => {
        if (typeof body === 'object') {
            body = {
                ...body,
                userId: user.id,
            }
        }
        return parse(TaskInsertSchema, body)
    })

    const { success } = await database.insert(tasks).values(task)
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
