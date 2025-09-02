import { eq } from 'drizzle-orm'
import { array, parse } from 'valibot'

import { database } from '~~/server/database/drizzle'
import { tasks } from '~~/server/database/schema'
import { TaskSelectSchema } from '~~/shared/utils/valibot/task-schema'

export default defineEventHandler(async (event) => {
    const { user } = await requireUserSession(event)

    const values = await database.query.tasks.findMany({
        where: eq(tasks.userId, user.id),
    })

    const validatedTasks = parse(array(TaskSelectSchema), values)
    return validatedTasks
})
