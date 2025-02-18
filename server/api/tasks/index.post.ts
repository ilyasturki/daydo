import database from '@/server/db/database'
import { tasks } from '@/server/db/schema'

export default defineEventHandler(async (event) => {
    console.log('user', event.context.user)
    const data = await readBody(event)
    return await database.insert(tasks).values(data)
})
