import nodemailer from 'nodemailer'

export async function sendVerificationMail(
    originUrl: string,
    email: string,
    verificationToken: string,
    expirationHours: number,
) {
    const host = process.env.SMTP_HOST
    if (!host) {
        throw new Error('SMTP_HOST is not set')
    }
    const from = process.env.SMTP_FROM
    if (!from) {
        throw new Error('SMTP_FROM is not set')
    }

    console.log('SMTP_HOST', host)
    console.log('SMTP_USER', process.env.SMTP_USER)
    console.log('SMTP_PASSWORD', process.env.SMTP_PASSWORD)

    // Create a transporter with your SMTP server credentials
    const transporter = nodemailer.createTransport({
        host: host,
        port: 465,
        secure: true,
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASSWORD,
        },
    })

    // Email verification link
    const verificationUrl = `${originUrl}/verify-email?token=${verificationToken}`

    console.log('Verification URL:', verificationUrl)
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
