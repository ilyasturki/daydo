import database from '@/server/db/database'
import { verificationTokens, users } from '@/server/db/schema'
import { eq } from 'drizzle-orm'
import { Temporal } from 'temporal-polyfill'

type Body = {
    token: string
}

export default defineEventHandler(async (event) => {
    const { token } = await readBody<Body>(event)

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

    console.log(tokenData[0].expiresAt)
    console.log(Date.now())
    console.log(new Date(tokenData[0].expiresAt))

    // Check if token is expired
    if (tokenData[0].expiresAt < Temporal.Now.instant().epochSeconds) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Token expired',
        })
        // TODO - Delete the expired token from the database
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
