import database from '@/server/db/database'
import { verificationTokens, users } from '@/server/db/schema'
import { and, eq } from 'drizzle-orm'
import { parse } from 'valibot'
import { VerificationSchema } from '@/shared/valibot/user-schema'

export default defineEventHandler(async (event) => {
    const { token, email } = await readValidatedBody(event, (body) => {
        return parse(VerificationSchema, body)
    })

    const user = await getUser(email)
    await requireTokenVerification(token, user.id)

    // Mark the user as verified
    await database
        .update(users)
        .set({ isEmailVerified: true })
        .where(eq(users.id, user.id))

    // Sign in the user after email verification
    await signIn(event, user.id)

    return {
        message: 'Email verified successfully! User has been signed in.',
    }
})

async function getUser(email: string) {
    const fetchedUser = await database
        .select()
        .from(users)
        .where(eq(users.email, email))
    const user = fetchedUser[0]
    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
    if (!user) {
        throw createError({
            statusCode: 400,
            statusMessage: `User with email ${email} not found`,
        })
    }
    if (user.isEmailVerified) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Email already verified',
        })
    }

    return user
}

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
