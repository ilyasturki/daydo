import type { H3Event } from 'h3'
import { Temporal } from 'temporal-polyfill'

export async function signIn(event: H3Event, userId: string) {
    const sessionDuration = Temporal.Duration.from({ days: 60 })
    const sessionExpiration =
        Temporal.Now.zonedDateTimeISO().add(sessionDuration)
    const sessionId = crypto.randomUUID()

    await useDB()
        .insert(sessions)
        .values({
            id: sessionId,
            userId: userId,
            expiresAt: new Date(sessionExpiration.epochMilliseconds),
        })

    const user = await useDB().query.users.findFirst({
        where: eq(users.id, userId),
    })
    if (!user) {
        throw createError({
            statusCode: 500,
            statusMessage: 'Failed to get all user data',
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
            generateId: () => sessionId,
            maxAge: sessionDuration.total('seconds'),
        },
    )
}
