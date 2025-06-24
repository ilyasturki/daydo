import { randomInt } from 'crypto'
import { verificationTokens } from '@/server/database/schema'
import { Temporal } from 'temporal-polyfill'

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
    await useDB()
        .insert(verificationTokens)
        .values({
            userId,
            token,
            expiresAt: new Date(expiration.epochMilliseconds),
        })

    return { token, expiration }
}
