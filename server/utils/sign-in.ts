import type { H3Event } from 'h3'

import { getUserSessionData, sessionDuration } from './session'

export async function signIn(event: H3Event, userId: string) {
    const user = await useDB().query.users.findFirst({
        where: eq(users.id, userId),
    })
    if (!user) {
        throw createError({
            statusCode: 500,
            statusMessage: 'Unable to sign in user',
        })
    }

    await replaceUserSession(
        event,
        {
            user: getUserSessionData(user),
        },
        {
            maxAge: sessionDuration.total('seconds'),
        },
    )
}
