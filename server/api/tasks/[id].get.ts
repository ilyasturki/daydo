import type { TaskSelect } from '~~/shared/types/database/task'
import { requireActiveSession } from '~~/server/utils/auth/session'
import { requireTask } from '~~/server/utils/task'

export default defineEventHandler(async (event): Promise<TaskSelect> => {
    const { user } = await requireActiveSession(event)
    return await requireTask(event, user.id)
})
