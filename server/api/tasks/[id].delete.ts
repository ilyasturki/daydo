import database from '@/server/db/database'
import { tasks } from '@/server/db/schema'
import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
    const idParam = getRouterParam(event, 'id')
    if (!idParam) {
        throw createError({
            statusCode: 400,
            statusMessage: 'ID parameter is missing',
        })
    }
    const id = Number(idParam)

    return await database.delete(tasks).where(eq(tasks.id, id))
})
