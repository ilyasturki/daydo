import database from '@/server/db/database'
import { users } from '@/server/db/schema'

export default defineEventHandler(async (event) => {
    const data = await readBody(event)
    return await database.insert(users).values(data)
})
