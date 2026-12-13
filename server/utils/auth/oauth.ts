import { eq } from 'drizzle-orm'

import { database } from '~~/server/database/drizzle'
import { users } from '~~/server/database/schema'
import { notify } from '~~/server/utils/notify'
import { track } from '~~/server/utils/track'
import { logger } from '~~/shared/utils/logger'

export interface OAuthUser {
    email: string
    providerIdKey: 'googleId' | 'githubId'
    providerId: string | number
}

export async function updateOrInsertUser({
    email,
    providerId,
    providerIdKey,
}: OAuthUser) {
    const existingUser = await database.query.users.findFirst({
        where: eq(users.email, email),
    })

    if (existingUser !== undefined) {
        if (existingUser[providerIdKey] === providerId) {
            return existingUser
        }

        const [updatedUser] = await database
            .update(users)
            .set({
                email,
                [providerIdKey]: providerId,
            })
            .where(eq(users.id, existingUser.id))
            .returning()

        if (updatedUser === undefined) {
            logger.error(`Failed to update user with provider ${providerIdKey}`)
            return undefined
        }

        return updatedUser
    }

    const [insertedUser] = await database
        .insert(users)
        .values({
            email,
            [providerIdKey]: providerId,
        })
        .returning()

    if (insertedUser === undefined) {
        logger.error('Failed to create new user')
        return undefined
    }

    notify({
        title: 'New user',
        message: `Signed up with ${providerIdKey === 'googleId' ? 'Google' : 'GitHub'}: ${email}`,
        tags: ['tada'],
    })
    track('signup', insertedUser.id, {
        method: providerIdKey === 'googleId' ? 'google' : 'github',
    })

    return insertedUser
}
