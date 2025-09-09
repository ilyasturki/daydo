import { eq } from 'drizzle-orm'

import { database } from '~~/server/database/drizzle'
import { users } from '~~/server/database/schema'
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
            // User already exists with the same provider ID, return existing user
            return existingUser
        }

        // User already exists, update their provider ID
        const [updatedUser] = await database
            .update(users)
            .set({
                email,
                [providerIdKey]: providerId,
            })
            .where(eq(users.id, existingUser.id))
            .returning()

        if (updatedUser !== undefined) {
            logger.error(`Failed to update user with provider ${providerIdKey}`)
            return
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

    if (insertedUser !== undefined) {
        logger.error('Failed to create new user')
        return
    }

    return insertedUser
}
