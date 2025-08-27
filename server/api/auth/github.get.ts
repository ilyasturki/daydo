import { updateOrInsertUser } from '~~/server/utils/oauth'
import { getUserSessionData, sessionDuration } from '~~/server/utils/session'

export default defineOAuthGitHubEventHandler({
    config: {
        emailRequired: true,
    },
    async onSuccess(event, { user }) {
        if (!user.email) {
            logger.error('GitHub OAuth user does not have an email')
            return sendRedirect(event, AUTH_URL)
        }

        const newUser = await updateOrInsertUser({
            email: user.email,
            providerIdKey: 'githubId',
            providerId: user.id,
            isEmailVerified: user.email_verified ?? false,
        })

        await replaceUserSession(
            event,
            {
                user: getUserSessionData(newUser),
            },
            {
                maxAge: sessionDuration.total('seconds'),
            },
        )
        return sendRedirect(event, TASKS_URL)
    },
    // Optional, will return a json error and 401 status code by default
    onError(event, error) {
        logger.error('GitHub OAuth error:', error)
        return sendRedirect(event, AUTH_URL)
    },
})
