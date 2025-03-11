import database from '@/server/db/database'
import { sessions, users } from '../db/schema'
import type { H3Event } from 'h3'
import { eq } from 'drizzle-orm'

export async function signIn(event: H3Event, userId: string) {
    const sessionDuration = Temporal.Duration.from({ days: 60 })
    const sessionExpiration =
        Temporal.Now.zonedDateTimeISO().add(sessionDuration)
    const sessionId = crypto.randomUUID()

    await database.insert(sessions).values({
        id: sessionId,
        userId: userId,
        expiresAt: sessionExpiration.epochSeconds,
    })

    await setUserSession(
        event,
        {
            userId,
        },
        {
            generateId: () => sessionId,
            maxAge: sessionDuration.total('seconds'),
        },
    )
}

export async function getActiveSession(event: H3Event) {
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

export async function getCurrentUser(event: H3Event) {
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
