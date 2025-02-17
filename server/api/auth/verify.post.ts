import database from '@/server/db/database'
import { verificationTokens, users } from '@/server/db/schema'
import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
    const body = await readBody(event)
    const { token } = body ?? {}

    if (!token) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Token is required',
        })
    }

    // Find token in the database
    const tokenData = await database
        .select()
        .from(verificationTokens)
        .where(eq(verificationTokens.token, token))
    if (!tokenData.length) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Invalid or expired token',
        })
    }

    // Check if token is expired
    if (tokenData[0].expiresAt < Date.now()) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Token expired',
        })
    }

    // Delete the verification token
    await database
        .delete(verificationTokens)
        .where(eq(verificationTokens.token, token))

    // Mark the user as verified
    await database
        .update(users)
        .set({ isEmailVerified: true })
        .where(eq(users.id, tokenData[0].userId))

    // Sign in the user after email verification
    await signIn(tokenData[0].userId, event)

    return {
        message: 'Email verified successfully! User has been signed in.',
    }
})
