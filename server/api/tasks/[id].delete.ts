import { and, eq } from 'drizzle-orm'
import { parse } from 'valibot'

import { database } from '~~/server/database/drizzle'
import { tasks } from '~~/server/database/schema'
import { TaskSelectSchema } from '~~/shared/utils/valibot/task-schema'
import { ClientIdSchema, IDParamSchema } from '~~/shared/utils/valibot/valibot'

export default defineEventHandler(async (event) => {
    const { user } = await requireUserSession(event)
    const query = await getValidatedQuery(event, (q) =>
        parse(ClientIdSchema, q),
    )

    const param = await getValidatedRouterParams(event, (params) =>
        parse(IDParamSchema, params),
    )

    const [deletedTask] = await database
        .delete(tasks)
        .where(and(eq(tasks.userId, user.id), eq(tasks.id, param.id)))
        .returning()

    useNitroApp().hooks.callHook(`tasks:sse:broadcast`, user.id, {
        action: 'remove',
        payload: { id: param.id },
        clientId: query.clientUUID,
    })

    const validatedTask = parse(TaskSelectSchema, deletedTask)
    return validatedTask
})
