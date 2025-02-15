import database from '~/server/db/database'
import { sessions } from '~/server/db/schema'
import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
    const sessionId = getCookie(event, 'session')
    if (!sessionId) {
        setResponseStatus(event, 201)
        return { message: 'No session to log out of' }
    }

    await database.delete(sessions).where(eq(sessions.id, sessionId)).execute()
    setCookie(event, 'session', '', {
        httpOnly: true,
        secure: true,
        sameSite: 'lax',
        path: '/',
        maxAge: 0,
    })

    return { message: 'Logged out successfully' }
})
