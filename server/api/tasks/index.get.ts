import type { TaskSelect } from '~~/shared/types/database/task'

import { eq } from 'drizzle-orm'

import { database } from '~~/server/database/drizzle'
import { tasks } from '~~/server/database/schema'

export default defineEventHandler(async (event): Promise<TaskSelect[]> => {
    const { user } = await requireUserSession(event)

    return await database.query.tasks.findMany({
        where: eq(tasks.userId, user.id),
    })
})
