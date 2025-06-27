import type { H3Event } from 'h3'
import { Temporal } from 'temporal-polyfill'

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

    const sessionDuration = Temporal.Duration.from({ days: 60 })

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
