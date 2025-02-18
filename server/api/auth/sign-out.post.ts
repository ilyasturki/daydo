import database from '~/server/db/database'
import { sessions } from '~/server/db/schema'
import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
    const sessionId = getCookie(event, 'session')
    if (!sessionId) {
        setResponseStatus(event, 201)
        return { message: 'No session to sign out of' }
    }

    deleteCookie(event, 'session')
    await database.delete(sessions).where(eq(sessions.id, sessionId))

    return { message: 'Logged out successfully' }
})
