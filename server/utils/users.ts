import database from '@/server/db/database'
import { sessions } from '../db/schema'
import type { EventHandlerRequest, H3Event } from 'h3'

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
