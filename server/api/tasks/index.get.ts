import { eq } from 'drizzle-orm'

import type { TaskSelect } from '~~/shared/types/database/task'
import { database } from '~~/server/database/drizzle'
import { tasks } from '~~/server/database/schema'
import { requireActiveSession } from '~~/server/utils/auth/session'

export default defineEventHandler(async (event): Promise<TaskSelect[]> => {
    const { user } = await requireActiveSession(event)

    return await database.query.tasks.findMany({
        where: eq(tasks.userId, user.id),
    })
})
