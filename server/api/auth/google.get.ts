import { Temporal } from 'temporal-polyfill'
import { updateOrInsertUser } from '@/server/utils/oauth'

export default defineOAuthGoogleEventHandler({
    async onSuccess(event, { user }) {
        // logger.info('Google OAuth user:', user)

        const newUser = await updateOrInsertUser({
            email: user.email as string,
            providerIdKey: 'googleId',
            providerId: user.sub as string,
            isEmailVerified: user.email_verified ?? false,
        })

        const { hashedPassword, updatedAt, ...userSession } = newUser
        const sessionDuration = Temporal.Duration.from({ days: 60 })

        await replaceUserSession(
            event,
            {
                user: {
                    ...userSession,
                    hasPassword: !!hashedPassword,
                },
            },
            {
                maxAge: sessionDuration.total('seconds'),
            },
        )
        return sendRedirect(event, '/tasks')
    },
    // Optional, will return a json error and 401 status code by default
    onError(event, error) {
        logger.error('Google OAuth error:', error)
        return sendRedirect(event, '/auth')
    },
})
