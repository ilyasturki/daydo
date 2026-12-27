import type { H3Event } from 'h3'
import { eq } from 'drizzle-orm'
import { Temporal } from 'temporal-polyfill'

import type { User as UserAuth, UserSession } from '#auth-utils'
import type { User } from '~~/shared/types/database/user'
import { database } from '~~/server/database/drizzle'
import { revokedSessions, users } from '~~/server/database/schema'

export const sessionDuration = Temporal.Duration.from({ days: 60 })

const RECENT_SIGN_IN_MS = 10 * 60 * 1000

export function isRecentSignIn({ signedInAt = 0 }: UserSession) {
    return Date.now() - signedInAt < RECENT_SIGN_IN_MS
}

export function getUserSessionData(user: User): UserAuth {
    return {
        id: user.id,
        email: user.email,
        hasPassword: Boolean(user.hashedPassword),
        createdAt: user.createdAt,
    }
}

// Cookies sealed before `signedInAt` existed stay valid until a password change.
export function findSessionUser({ id, user, signedInAt = 0 }: UserSession) {
    if (user === undefined) return undefined

    const account = database.query.users
        .findFirst({ where: eq(users.id, user.id) })
        .sync()
    const revoked = database.query.revokedSessions
        .findFirst({ where: eq(revokedSessions.id, id) })
        .sync()
    if (revoked || signedInAt < (account?.passwordChangedAt ?? 0)) {
        return undefined
    }
    return account
}

export async function requireActiveSession(event: H3Event) {
    const session = await requireUserSession(event)
    if (!findSessionUser(session)) {
        throw createError({ statusCode: 401, statusMessage: 'Unauthorized' })
    }
    return session
}
