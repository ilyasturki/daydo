import database from '@/server/db/database'
import { randomInt } from 'crypto'
import { verificationTokens } from '@/server/db/schema'

function generateOTP() {
    return randomInt(100000, 999999).toString()
}

// Generate a unique verification token
export async function generateVerificationToken(userId: string) {
    const token = generateOTP()
    const expiration = Temporal.Now.instant()
        .add({
            hours: 2,
        })
        .toZonedDateTimeISO('UTC')

    // Store token in the database
    await database.insert(verificationTokens).values({
        userId,
        token,
        expiresAt: expiration.epochSeconds,
    })

    return { token, expiration }
}
