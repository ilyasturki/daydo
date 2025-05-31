import { Resend } from 'resend'
import { Temporal } from 'temporal-polyfill'

export async function sendVerificationTokenByMail(
    email: string,
    verificationToken: string,
    expiration: Temporal.ZonedDateTime,
) {
    // if (import.meta.dev) {
    //     logger.info(`Verification token: ${verificationToken}`)
    //     return
    // }

    const config = useRuntimeConfig()
    const from = config.smtpFrom
    if (!from) {
        throw new Error('SMTP_FROM is not set')
    }
    const password = config.smtpPassword
    if (!password) {
        throw new Error('SMTP_PASSWORD is not set')
    }

    const resend = new Resend(config.smtpPassword)

    const durationFormat = await formatExpiration(expiration)

    // Send email
    const { error } = await resend.emails.send({
        from: `ToDooDay <${from}>`,
        to: [email],
        subject: 'Verification Email',
        html: `<p>Copy the following token to verify your email:</p>
        <p>${verificationToken}</p>
        <p>This token will expire in ${durationFormat}.</p>`,
        text: `Copy the following token to verify your email: ${verificationToken}. This token will expire in ${durationFormat}.`,
    })

    // TODO handle error properly
    if (error) {
        logger.error(`Failed to send verification token to ${email}:`, error)
        return
    }

    logger.info(`Verification token sent to ${email}`)
}

async function formatExpiration(expiration: Temporal.ZonedDateTime) {
    const instant = Temporal.Now.instant()
    const duration = instant.until(expiration.toInstant())
    const roundedDuration = duration.round({
        largestUnit: 'hour',
        smallestUnit: 'minute',
        roundingIncrement: 1,
    })
    return roundedDuration.toLocaleString('en-US')
}
