import type { H3Event } from 'h3'
import type { RequestEvent } from 'nuxt/server'
import { eq } from 'drizzle-orm'

import { database } from '~~/server/database/drizzle'
import { users } from '~~/server/database/schema'
import { getUserSessionData, sessionDuration } from './session'

export async function signIn(event: H3Event | RequestEvent, userId: string) {
    const user = await database.query.users.findFirst({
        where: eq(users.id, userId),
    })
    if (!user) {
        throw createError({
            statusCode: 500,
            statusMessage: 'Unable to sign in user',
        })
    }

    // Revokes the browser's previous session and starts a new session id.
    await clearUserSession(event)
    await replaceUserSession(
        event,
        {
            user: getUserSessionData(user),
            signedInAt: Date.now(),
        },
        {
            maxAge: sessionDuration.total('seconds'),
        },
    )
}
