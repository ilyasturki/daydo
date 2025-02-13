import database from '@/server/db/database'
import { users } from '@/server/db/schema'
import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
    const idParam = getRouterParam(event, 'id')
    if (!idParam) {
        throw new Error('ID parameter is missing')
    }
    const id = Number(idParam)

    return await database
        .select()
        .from(users)
        .where(eq(users.id, id))
        .limit(1)
        .then((rows) => rows[0])
})
