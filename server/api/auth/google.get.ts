import { updateOrInsertUser } from '~~/server/utils/oauth'
import { getUserSessionData, sessionDuration } from '~~/server/utils/session'

export default defineOAuthGoogleEventHandler({
    async onSuccess(event, { user }) {
        // logger.info('Google OAuth user:', user)

        const newUser = await updateOrInsertUser({
            email: user.email as string,
            providerIdKey: 'googleId',
            providerId: user.sub as string,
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
        logger.error('Google OAuth error:', error)
        return sendRedirect(event, AUTH_URL)
    },
})
