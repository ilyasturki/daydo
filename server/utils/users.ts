import type { H3Event } from 'h3'
import { Temporal } from 'temporal-polyfill'

export async function signIn(event: H3Event, userId: string) {
    const sessionDuration = Temporal.Duration.from({ days: 60 })
    const sessionExpiration =
        Temporal.Now.zonedDateTimeISO().add(sessionDuration)

    // Create a new session from the current user session
    const session = await getUserSession(event)

    await useDB().insert(sessions).values({
        id: session.id,
        userId: userId,
        expiresAt: sessionExpiration.toInstant().toString(),
    })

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
            user: {
                id: user.id,
                email: user.email,
                isEmailVerified: user.isEmailVerified,
                hasPassword: !!user.hashedPassword,
            },
        },
        {
            maxAge: sessionDuration.total('seconds'),
        },
    )
}
