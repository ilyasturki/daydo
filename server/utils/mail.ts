import { Resend } from 'resend'
import { Temporal } from 'temporal-polyfill'

export async function sendVerificationTokenByMail(
    email: string,
    verificationToken: string,
    expiration: Temporal.ZonedDateTime,
) {
    const config = useRuntimeConfig()
    const from = config.smtpFrom
    // console.log('config', JSON.stringify(config))
    // console.log('RESEND_API_KEY', process.env.RESEND_API_KEY)
    // console.log('NUXT_RESEND_API_KEY', process.env.NUXT_RESEND_API_KEY)
    if (from === undefined || from === '') {
        logger.error('SMTP_FROM is not set', JSON.stringify(from))
        throw createMailError()
    }
    const password = config.resendApiKey
    if (password === undefined || password === '') {
        logger.error('RESEND_API_KEY is not set', JSON.stringify(password))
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

function createMailError() {
    return createError({
        statusCode: 500,
        statusMessage: 'Failed to send verification token',
    })
}
