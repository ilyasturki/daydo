import type { H3Event } from 'h3'
import { Resend } from 'resend'
import { Temporal } from 'temporal-polyfill'

export async function sendVerificationTokenByMail(
    event: H3Event,
    email: string,
    verificationToken: string,
    expiration: Temporal.Instant,
) {
    const config = useRuntimeConfig(event)
    const from = config.smtpFrom
    if (from === undefined || from === '') {
        logger.error('SMTP_FROM is not set', from)
        throw createMailError()
    }
    const password = config.resendApiKey
    if (password === undefined || password === '') {
        logger.error('RESEND_API_KEY is not set', password)
        throw createMailError()
    }

    const resend = new Resend(password)

    const durationFormat = await formatExpiration(expiration)

    // Send email
    const { error } = await resend.emails.send({
        from: `ToDoo <${from}>`,
        to: [email],
        subject: 'Verification Email',
        html: `<p>Copy the following token to verify your email:</p>
        <p>${verificationToken}</p>
        <p>This token will expire in ${durationFormat}.</p>`,
        text: `Copy the following token to verify your email: ${verificationToken}. This token will expire in ${durationFormat}.`,
    })

    if (error) {
        logger.error(`Failed to send verification token to ${email}:`, error)
        throw createError({
            statusCode: 500,
            statusMessage: `Failed to send verification token to ${email}: ${error.name} - ${error.message}`,
        })
    }

    logger.info(`Verification token sent to ${email}`)
}

async function formatExpiration(expiration: Temporal.Instant) {
    const instant = Temporal.Now.instant()
    const duration = instant.until(expiration)
    const roundedDuration = duration.round({
        largestUnit: 'hour',
        smallestUnit: 'minute',
        roundingIncrement: 1,
    })
    // return roundedDuration.toLocaleString('en-US')
    return roundedDuration.toLocaleString()
}

function createMailError() {
    return createError({
        statusCode: 500,
        statusMessage: 'Failed to send verification token',
    })
}
