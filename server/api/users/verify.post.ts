import database from '@/server/db/database'
import { verificationTokens, users } from '@/server/db/schema'
import { and, eq } from 'drizzle-orm'
import { parse } from 'valibot'
import { VerificationSchema } from '@/shared/valibot/user-schema'

export default defineEventHandler(async (event) => {
    const { token, id } = await readValidatedBody(event, (body) => {
        return parse(VerificationSchema, body)
    })

    await requireTokenVerification(token, id)

    // Mark the user as verified
    const fetchedUser = await database
        .update(users)
        .set({ isEmailVerified: true })
        .where(eq(users.id, id))
        .returning()
    const user = fetchedUser.length > 0 ? fetchedUser[0] : undefined
    if (!user) {
        throw createError({
            statusCode: 400,
            statusMessage: 'User does not exist',
        })
    }

    // Sign in the user after email verification
    await signIn(event, user.id)

    return {
        hasPassword: !!user.hashedPassword,
    }
})

async function requireTokenVerification(token: string, userId: string) {
    // Find token in the database
    const fetchedToken = await database
        .select()
        .from(verificationTokens)
        .where(
            and(
                eq(verificationTokens.userId, userId),
                eq(verificationTokens.token, token),
            ),
        )
    const tokenData = fetchedToken[0]
    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
    if (!tokenData) {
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
    if (tokenData.expiresAt < Temporal.Now.instant().epochSeconds) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Token expired',
        })
    }
}
