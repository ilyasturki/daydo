import { and, eq } from 'drizzle-orm'
import { Temporal } from 'temporal-polyfill'
import { parse } from 'valibot'

import { database } from '~~/server/database/drizzle'
import { users, verificationTokens } from '~~/server/database/schema'
import { VerificationSchema } from '~~/shared/utils/valibot/user-schema'

export default defineEventHandler(async (event) => {
    const { email, token } = await readValidatedBody(event, (body) => {
        return parse(VerificationSchema, body)
    })

    const user = await database.query.users.findFirst({
        where: eq(users.email, email),
    })
    if (user === undefined) {
        throw createError({
            statusCode: 400,
            statusMessage: 'User does not exist',
        })
    }

    await requireTokenVerification(token, user.id)

    // Mark the user as verified
    await database
        .update(users)
        .set({ isEmailVerified: true })
        .where(eq(users.id, user.id))

    // Sign in the user after email verification
    await signIn(event, user.id)

    return {
        hasPassword: Boolean(user.hashedPassword),
    }
})

async function requireTokenVerification(token: string, userId: string) {
    // Find token in the database
    const tokenData = await database.query.verificationTokens.findFirst({
        where: and(
            eq(verificationTokens.userId, userId),
            eq(verificationTokens.token, token),
        ),
    })
    if (tokenData === undefined) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Invalid or expired token',
        })
    }

    // Delete the verification token
    await database
        .delete(verificationTokens)
        .where(eq(verificationTokens.id, tokenData.id))

    // Check if token is expired
    if (
        Temporal.Instant.from(tokenData.expiresAt).epochMilliseconds
        < Temporal.Now.instant().epochMilliseconds
    ) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Token expired',
        })
    }
}
