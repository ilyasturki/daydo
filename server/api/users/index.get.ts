import database from '@/server/db/database'
import { users } from '@/server/db/schema'

export default defineEventHandler(async () => {
    return await database.select().from(users).all()
})
