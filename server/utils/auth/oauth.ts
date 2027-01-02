import { eq, inArray } from 'drizzle-orm'

import type { OAuthError } from '~~/shared/utils/valibot/oauth-schema'
import { database } from '~~/server/database/drizzle'
import { users } from '~~/server/database/schema'
import { notify } from '~~/server/utils/notify'
import { track } from '~~/server/utils/track'
import { logger } from '~~/shared/utils/logger'
import { OAUTH_ERROR_CODES } from '~~/shared/utils/valibot/oauth-schema'

type User = typeof users.$inferSelect

export interface OAuthUser {
    // Verified by the provider, the one to sign up with first.
    emails: [string, ...string[]]
    providerIdKey: 'googleId' | 'githubId'
    providerId: string | number
}

export async function findOrCreateUser({
    emails,
    providerId,
    providerIdKey,
}: OAuthUser): Promise<{ user: User } | { error: OAuthError }> {
    const linkedUser = await database.query.users.findFirst({
        where: eq(users[providerIdKey], providerId),
    })
    if (linkedUser !== undefined) return { user: linkedUser }

    const matches = await database.query.users.findMany({
        where: inArray(users.email, emails),
    })
    if (matches.length > 0) {
        const match = emails
            .map((email) => matches.find((user) => user.email === email))
            .find((user) => user?.[providerIdKey] === null)
        if (match === undefined) {
            logger.error(`Account already linked to another ${providerIdKey}`)
            return { error: OAUTH_ERROR_CODES.ACCOUNT_LINKED }
        }

        const [updatedUser] = await database
            .update(users)
            .set({ [providerIdKey]: providerId })
            .where(eq(users.id, match.id))
            .returning()

        if (updatedUser === undefined) {
            logger.error(`Failed to update user with provider ${providerIdKey}`)
            return { error: OAUTH_ERROR_CODES.DATABASE_ERROR }
        }

        return { user: updatedUser }
    }

    const [email] = emails
    const [insertedUser] = await database
        .insert(users)
        .values({
            email,
            [providerIdKey]: providerId,
        })
        .returning()

    if (insertedUser === undefined) {
        logger.error('Failed to create new user')
        return { error: OAUTH_ERROR_CODES.DATABASE_ERROR }
    }

    notify({
        title: 'New user',
        message: `Signed up with ${providerIdKey === 'googleId' ? 'Google' : 'GitHub'}: ${email}`,
        tags: ['tada'],
    })
    track('signup', insertedUser.id, {
        method: providerIdKey === 'googleId' ? 'google' : 'github',
    })

    return { user: insertedUser }
}
