import database from '@/server/db/database'
import { sessions, users } from '../db/schema'
import type { EventHandlerRequest, H3Event } from 'h3'
import { eq } from 'drizzle-orm'
import { Temporal } from 'temporal-polyfill'

export async function signIn(
    userId: string,
    event: H3Event<EventHandlerRequest>,
) {
    const expirationDays = 90

    const sessionId = crypto.randomUUID()
    const expiresAtTemporal = Temporal.Now.zonedDateTimeISO().add({
        days: expirationDays,
    })
    const expiresAt = expiresAtTemporal.epochSeconds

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

export async function getActiveSession(event: H3Event<EventHandlerRequest>) {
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

    if (sessionRecord.expiresAt < Temporal.Now.instant().epochSeconds) {
        await database.delete(sessions).where(eq(sessions.id, sessionId))
        return undefined
    }

    return sessionRecord
}

export async function getCurrentUser(event: H3Event<EventHandlerRequest>) {
    const session = await getActiveSession(event)
    if (!session) {
        throw createError({
            statusCode: 401,
            statusMessage: 'Unauthorized. User not authenticated',
        })
    }
    const userRecord = await database
        .select()
        .from(users)
        .where(eq(users.id, session.userId))
        .get()
    if (!userRecord) {
        throw createError({
            statusCode: 401,
            statusMessage: 'Unauthorized. User not found',
        })
    }

    return userRecord
}
