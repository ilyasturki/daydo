import { Resend } from 'resend'
import { Temporal } from 'temporal-polyfill'

export async function sendVerificationTokenByMail(
    email: string,
    verificationToken: string,
    expiration: Temporal.ZonedDateTime,
) {
    if (import.meta.dev) {
        logger.info(`Verification token: ${verificationToken}`)
        return
    }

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
    await resend.emails.send({
        from: `Acme <${from}>`,
        to: [email],
        subject: 'Verification Email',
        html: `<p>Copy the following token to verify your email:</p>
        <p>${verificationToken}</p>
        <p>This token will expire in ${durationFormat}.</p>`,
    })

    logger.info(`Verification token sent to ${email}`)
}

import { shouldPolyfill } from '@formatjs/intl-durationformat/should-polyfill'
// Dynamically load the polyfill only if needed:
export async function polyfillDurationFormat() {
    // Check if the environment supports the requested locale
    const unsupportedLocale = shouldPolyfill()
    if (!unsupportedLocale) {
        return
    }
    logger.warn(`Polyfilling Intl.DurationFormat for ${unsupportedLocale}`)
    await import('@formatjs/intl-durationformat/polyfill-force')
}

async function formatExpiration(expiration: Temporal.ZonedDateTime) {
    const instant = Temporal.Now.instant()
    const duration = instant.until(expiration.toInstant())
    const roundedDuration = duration.round({
        largestUnit: 'hour',
        smallestUnit: 'minute',
        roundingIncrement: 1,
    })
    // await polyfillDurationFormat()
    // @ts-expect-error Intl.DurationFormat has been imported
    const format = new Intl.DurationFormat('en-US', { style: 'long' }).format(
        roundedDuration,
    )
    return format
}
