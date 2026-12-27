import { eq } from 'drizzle-orm'
import { parse } from 'valibot'

import { database } from '~~/server/database/drizzle'
import { users } from '~~/server/database/schema'
import {
    isRecentSignIn,
    requireActiveSession,
} from '~~/server/utils/auth/session'
import { signIn } from '~~/server/utils/auth/sign-in'
import { SetPasswordSchema } from '~~/shared/utils/valibot/user-schema'

export default defineEventHandler(async (event) => {
    const session = await requireActiveSession(event)

    const { currentPassword, newPassword } = await readValidatedBody(
        event,
        (body) => parse(SetPasswordSchema, body),
    )

    const userRecord = await database.query.users.findFirst({
        where: eq(users.id, session.user.id),
    })
    if (!userRecord) {
        throw createError({
            statusCode: 401,
            statusMessage: 'Cannot find user in database',
        })
    }

    // Changing an existing password requires confirming the current one.
    if (userRecord.hashedPassword !== null) {
        if (currentPassword === undefined) {
            throw createError({
                statusCode: 400,
                statusMessage: 'Your current password is required.',
            })
        }

        const isCurrentPasswordOk = await verifyPassword(
            userRecord.hashedPassword,
            currentPassword,
        )
        if (!isCurrentPasswordOk) {
            throw createError({
                statusCode: 400,
                statusMessage: 'Your current password is incorrect.',
            })
        }
    } else if (!isRecentSignIn(session)) {
        throw createError({
            statusCode: 403,
            statusMessage: 'Sign in again to set a password.',
        })
    }

    const hashedPassword = await hashPassword(newPassword)
    await database
        .update(users)
        .set({ hashedPassword, passwordChangedAt: Date.now() })
        .where(eq(users.id, userRecord.id))
    await signIn(event, userRecord.id)
})
