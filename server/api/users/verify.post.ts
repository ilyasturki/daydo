import { Temporal } from 'temporal-polyfill'
import { parse } from 'valibot'

export default defineEventHandler(async (event) => {
    const { email, token } = await readValidatedBody(event, (body) => {
        return parse(VerificationSchema, body)
    })

    const user = getSingle(
        await useDB().select().from(users).where(eq(users.email, email)),
    )
    if (user === undefined) {
        throw createError({
            statusCode: 400,
            statusMessage: 'User does not exist',
        })
    }

    await requireTokenVerification(token, user.id)

    // Mark the user as verified
    await useDB()
        .update(users)
        .set({ isEmailVerified: true })
        .where(eq(users.id, user.id))

    // Sign in the user after email verification
    await signIn(event, user.id)

    return {
        hasPassword: !!user.hashedPassword,
    }
})

async function requireTokenVerification(token: string, userId: string) {
    // Find token in the database
    const tokenData = getSingle(
        await useDB()
            .select()
            .from(verificationTokens)
            .where(
                and(
                    eq(verificationTokens.userId, userId),
                    eq(verificationTokens.token, token),
                ),
            ),
    )
    if (tokenData === undefined) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Invalid or expired token',
        })
    }

    // Delete the verification token
    await useDB()
        .delete(verificationTokens)
        .where(eq(verificationTokens.id, tokenData.id))

    // Check if token is expired
    if (tokenData.expiresAt < Temporal.Now.instant().epochMilliseconds) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Token expired',
        })
    }
}
