import database from '@/server/db/database'
import { tasks } from '@/server/db/schema'

export default defineEventHandler(async () => {
    return await database.select().from(tasks).all()
})
