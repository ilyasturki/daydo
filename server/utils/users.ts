import type { H3Event } from 'h3'

export async function signIn(event: H3Event, userId: string) {
    const sessionDuration = Temporal.Duration.from({ days: 60 })
    const sessionExpiration =
        Temporal.Now.zonedDateTimeISO().add(sessionDuration)
    const sessionId = crypto.randomUUID()

    const { success } = await useDB().insert(sessions).values({
        id: sessionId,
        userId: userId,
        expiresAt: sessionExpiration.epochSeconds,
    })
    if (!success) {
        throw createError({
            statusCode: 500,
            statusMessage: 'Failed to create session',
        })
    }

    const user = getSingle(
        await useDB().select().from(users).where(eq(users.id, userId)),
    )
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

export async function getActiveSession(event: H3Event) {
    const sessionId = getCookie(event, 'session')

    if (!sessionId) {
        return undefined
    }

    const sessionRecord = await useDB()
        .select()
        .from(sessions)
        .where(eq(sessions.id, sessionId))
        .get()

    if (!sessionRecord) {
        return undefined
    }

    if (sessionRecord.expiresAt < Temporal.Now.instant().epochSeconds) {
        await useDB().delete(sessions).where(eq(sessions.id, sessionId))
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
    const userRecord = await useDB()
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
