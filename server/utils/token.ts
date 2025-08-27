import { randomBytes } from 'crypto'
import { verificationTokens } from '~~/server/database/schema'
import { Temporal } from 'temporal-polyfill'

function generateOTP() {
    const buffer = randomBytes(4)
    const value = buffer.readUInt32BE(0)
    return ((value % 900000) + 100000).toString()
}

// Generate a unique verification token
export async function generateVerificationToken(userId: string) {
    const token = generateOTP()
    const expiration = Temporal.Now.instant().add({
        hours: 2,
    })

    // Store token in the database
    await useDB().insert(verificationTokens).values({
        userId,
        token,
        expiresAt: expiration.toString(),
    })

    return { token, expiration }
}

// Generate a unique password reset token
export async function generatePasswordResetToken(userId: string) {
    const token = generateOTP()
    const expiration = Temporal.Now.instant().add({
        hours: 1, // Shorter expiration for password reset
    })

    // Clear any existing password reset tokens for this user
    await useDB()
        .delete(verificationTokens)
        .where(eq(verificationTokens.userId, userId))

    // Store new token in the database
    await useDB().insert(verificationTokens).values({
        userId,
        token,
        expiresAt: expiration.toString(),
    })

    return { token, expiration }
}
