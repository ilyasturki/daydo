import { and, eq } from 'drizzle-orm'
import { parse, pick } from 'valibot'

import { database } from '~~/server/database/drizzle'
import { tasks } from '~~/server/database/schema'
import { TaskSelectSchema } from '~~/shared/utils/valibot/task-schema'

const IDSchema = pick(TaskSelectSchema, ['id'])

export default defineEventHandler(async (event) => {
    const { user } = await requireUserSession(event)
    const { id: taskId } = await getValidatedRouterParams(event, (params) =>
        parse(IDSchema, params),
    )

    const task = await database.query.tasks.findFirst({
        where: and(eq(tasks.id, taskId), eq(tasks.userId, user.id)),
    })

    if (task === undefined) {
        throw createError({
            statusCode: 404,
            statusMessage: 'Record not found',
        })
    }

    const validatedTask = parse(TaskSelectSchema, task)
    return validatedTask
})
