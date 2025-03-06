import database from '@/server/db/database'
import { randomInt } from 'crypto'
import { Temporal } from 'temporal-polyfill'
import { verificationTokens } from '@/server/db/schema'

function generateOTP() {
    return randomInt(100000, 999999).toString()
}

// Generate a unique verification token
export async function generateVerificationToken(
    userId: string,
    expiration: Temporal.ZonedDateTime,
) {
    const verificationToken = generateOTP()

    // Store token in the database
    await database.insert(verificationTokens).values({
        userId: userId,
        token: verificationToken,
        expiresAt: expiration.epochSeconds,
    })

    return verificationToken
}
