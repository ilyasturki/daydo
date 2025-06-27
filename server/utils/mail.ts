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
    const password = config.resendApiKey
    if (password === undefined || password === '') {
        logger.error('NUXT_RESEND_API_KEY is not set', password)
        throw createMailError()
    }

    const resend = new Resend(password)

    const durationFormat = formatExpiration(expiration)

    // Send email
    const { error } = await resend.emails.send({
        from: `DayDo <auth@notify.todoo.day>`,
        to: [email],
        subject: 'Verify Your Email Address',
        html: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Email Verification</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333; background-color: #f8fafc;">
    <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
        <div style="background: white; border-radius: 12px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); overflow: hidden;">
            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px 30px; text-align: center;">
                <h1 style="color: white; margin: 0; font-size: 28px; font-weight: 600;">DayDo</h1>
                <p style="color: rgba(255, 255, 255, 0.9); margin: 8px 0 0; font-size: 16px;">Organize your day, accomplish your goals</p>
            </div>
            
            <div style="padding: 40px 30px;">
                <h2 style="color: #1f2937; margin: 0 0 24px; font-size: 24px; font-weight: 600;">Verify Your Email Address</h2>
                
                <p style="color: #6b7280; margin: 0 0 32px; font-size: 16px;">
                    Thank you for signing up! Please use the verification code below to complete your account setup.
                </p>
                
                <div style="background: #f8fafc; border: 2px dashed #d1d5db; border-radius: 8px; padding: 24px; text-align: center; margin: 32px 0;">
                    <p style="color: #374151; margin: 0 0 12px; font-size: 14px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.5px;">Verification Code</p>
                    <div style="background: white; border: 1px solid #e5e7eb; border-radius: 6px; padding: 16px; display: inline-block; font-family: 'Courier New', monospace; font-size: 24px; font-weight: 600; color: #1f2937; letter-spacing: 2px;">${verificationToken}</div>
                </div>
                
                <div style="background: #fef3c7; border-left: 4px solid #f59e0b; padding: 16px; border-radius: 6px; margin: 32px 0;">
                    <p style="color: #92400e; margin: 0; font-size: 14px;">
                        <strong>⏰ Important:</strong> This verification code will expire in <strong>${durationFormat}</strong>. Please verify your email before it expires.
                    </p>
                </div>
                
                <p style="color: #6b7280; margin: 32px 0 0; font-size: 14px; line-height: 1.5;">
                    If you didn't create an account with DayDo, you can safely ignore this email.
                </p>
            </div>
            
            <div style="background: #f9fafb; padding: 24px 30px; border-top: 1px solid #e5e7eb;">
                <p style="color: #9ca3af; margin: 0; font-size: 12px; text-align: center;">
                    © 2024 DayDo. All rights reserved.
                </p>
            </div>
        </div>
    </div>
</body>
</html>`,
        text: `
DayDo - Email Verification

Thank you for signing up! Please use the verification code below to complete your account setup.

Verification Code: ${verificationToken}

⏰ Important: This verification code will expire in ${durationFormat}. Please verify your email before it expires.

If you didn't create an account with DayDo, you can safely ignore this email.

© 2024 DayDo. All rights reserved.
        `,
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

function formatExpiration(expiration: Temporal.Instant) {
    const instant = Temporal.Now.instant()
    const duration = instant.until(expiration)
    const roundedDuration = duration.round({
        largestUnit: 'hour',
        smallestUnit: 'minute',
        roundingIncrement: 1,
    })

    // Intl.DurationFormat is not available in Node.js yet

    const hours = roundedDuration.hours

    return `${hours} hour${hours !== 1 ? 's' : ''}`
    // const minutes = roundedDuration.minutes
    // return `${hours} hour${hours !== 1 ? 's' : ''} and ${minutes} minute${minutes !== 1 ? 's' : ''}`
}

function createMailError() {
    return createError({
        statusCode: 500,
        statusMessage: 'Failed to send verification token',
    })
}
