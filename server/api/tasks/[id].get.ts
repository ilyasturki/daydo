import type { TaskSelect } from '~~/shared/types/database/task'

import { requireTask } from '~~/server/utils/task'

export default defineEventHandler(async (event): Promise<TaskSelect> => {
    const { user } = await requireUserSession(event)
    return await requireTask(event, user.id)
})
