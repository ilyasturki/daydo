import { updateOrInsertUser } from '@/server/utils/oauth'
import { Temporal } from 'temporal-polyfill'

export default defineOAuthGitHubEventHandler({
    config: {
        emailRequired: true,
    },
    async onSuccess(event, { user }) {
        if (!user.email) {
            logger.error('GitHub OAuth user does not have an email')
            return sendRedirect(event, '/auth')
        }

        const newUser = await updateOrInsertUser({
            email: user.email,
            providerIdKey: 'githubId',
            providerId: user.id,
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
        logger.error('GitHub OAuth error:', error)
        return sendRedirect(event, '/auth')
    },
})
