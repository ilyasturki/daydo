import database from '@/server/db/database'
import { tasks } from '@/server/db/schema'
import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
    const user = await getCurrentUser(event)

    return await database.select().from(tasks).where(eq(tasks.userId, user.id))
})
