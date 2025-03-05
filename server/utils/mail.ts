import nodemailer from 'nodemailer'

export async function sendVerificationMail(
    originUrl: string,
    email: string,
    verificationToken: string,
    expirationHours: number,
) {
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

    // Send email
    await transporter.sendMail({
        from: `Dailine <${from}>`,
        to: email,
        subject: 'Verify Your Email',
        html: `<p>Click the link below to verify your email</p>
        <a href="${verificationUrl}">${verificationUrl}</a>
        <p>This link will expire in ${expirationHours.toString()} hours.</p>`,
    })
}
