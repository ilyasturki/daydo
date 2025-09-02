import { randomBytes } from 'node:crypto'
import { eq } from 'drizzle-orm'
import { Temporal } from 'temporal-polyfill'

import { database } from '~~/server/database/drizzle'
import { verificationTokens } from '~~/server/database/schema'

// Constants to avoid magic numbers
const RANDOM_BYTES_SIZE = 4
const OTP_LENGTH = 6
const OTP_MIN = 10 ** (OTP_LENGTH - 1) // 100000 for 6 digits
const OTP_MAX = 10 ** OTP_LENGTH // 1000000 for 6 digits

function generateOTP(): string {
    const buffer = randomBytes(RANDOM_BYTES_SIZE)
    const value = buffer.readUInt32BE(0)
    const range = OTP_MAX - OTP_MIN
    return ((value % range) + OTP_MIN).toString()
}

// Generate a unique verification token
export async function generateVerificationToken(userId: string) {
    const token = generateOTP()
    const expiration = Temporal.Now.instant().add({
        hours: 2,
    })

    // Store token in the database
    await database.insert(verificationTokens).values({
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
    await database
        .delete(verificationTokens)
        .where(eq(verificationTokens.userId, userId))

    // Store new token in the database
    await database.insert(verificationTokens).values({
        userId,
        token,
        expiresAt: expiration.toString(),
    })

    return { token, expiration }
}
