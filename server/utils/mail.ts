import nodemailer from 'nodemailer'
import { Temporal } from 'temporal-polyfill'

export async function sendVerificationMail(
    originUrl: string,
    email: string,
    verificationToken: string,
    expiration: Temporal.ZonedDateTime,
) {
    if (import.meta.dev) {
        logger.info('Verification token: ', verificationToken)
        return
    }

    const config = useRuntimeConfig()

    const host = config.smtpHost
    if (!host) {
        throw new Error('SMTP_HOST is not set')
    }
    const from = config.smtpFrom
    if (!from) {
        throw new Error('SMTP_FROM is not set')
    }
    const user = config.smtpUser
    if (!user) {
        throw new Error('SMTP_USER is not set')
    }
    const password = config.smtpPassword
    if (!password) {
        throw new Error('SMTP_PASSWORD is not set')
    }

    // Create a transporter with your SMTP server credentials
    const transporter = nodemailer.createTransport({
        host: host,
        port: 465,
        secure: true,
        auth: {
            user: config.smtpUser,
            pass: config.smtpPassword,
        },
    })

    // Email verification link
    const verificationUrl = `${originUrl}/verify-email?token=${verificationToken}`
    const durationFormat = await formatExpiration(expiration)

    // Send email
    await transporter.sendMail({
        from: `Dailine <${from}>`,
        to: email,
        subject: 'Verify Your Email',
        html: `<p>Click the link below to verify your email</p>
        <a href="${verificationUrl}">${verificationUrl}</a>
        <p>This link will expire in ${durationFormat} hours.</p>`,
    })
}

import { shouldPolyfill } from '@formatjs/intl-durationformat/should-polyfill'
// Dynamically load the polyfill only if needed:
export async function polyfillDurationFormat() {
    // Check if the environment supports the requested locale
    const unsupportedLocale = shouldPolyfill()
    if (!unsupportedLocale) {
        return
    }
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
    await polyfillDurationFormat()
    // @ts-expect-error Intl.DurationFormat has been imported
    const format = new Intl.DurationFormat('en-US', { style: 'long' }).format(
        roundedDuration,
    )
    return format
}
