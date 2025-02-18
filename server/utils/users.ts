import database from '@/server/db/database'
import { sessions } from '../db/schema'
import type { EventHandlerRequest, H3Event } from 'h3'
import { eq } from 'drizzle-orm'

export async function signIn(
    userId: string,
    event: H3Event<EventHandlerRequest>,
) {
    const expirationDays = 90

    const sessionId = crypto.randomUUID()
    const expiresAt = Date.now() + 1000 * 60 * 60 * 24 * expirationDays

    await database
        .insert(sessions)
        .values({ id: sessionId, userId: userId, expiresAt })

    setCookie(event, 'session', sessionId, {
        httpOnly: true,
        secure: true,
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * expirationDays,
    })
}

export async function getUserSession(event: H3Event<EventHandlerRequest>) {
    const sessionId = getCookie(event, 'session')

    if (!sessionId) {
        return undefined
    }

    const sessionRecord = await database
        .select()
        .from(sessions)
        .where(eq(sessions.id, sessionId))
        .get()

    if (!sessionRecord) {
        return undefined
    }

    const epochTimeInSeconds = Math.floor(Date.now() / 1000)
    if (sessionRecord.expiresAt < epochTimeInSeconds) {
        await database.delete(sessions).where(eq(sessions.id, sessionId))
        return undefined
    }

    return sessionRecord
}
