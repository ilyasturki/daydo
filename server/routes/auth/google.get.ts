import { sendRedirect } from 'nuxt/server'

import { updateOrInsertUser } from '~~/server/utils/auth/oauth'
import {
    getUserSessionData,
    sessionDuration,
} from '~~/server/utils/auth/session'
import { logger } from '~~/shared/utils/logger'
import { OAUTH_ERROR_CODES } from '~~/shared/utils/valibot/oauth-schema'

interface GoogleOAuthUser {
    email_verified: boolean
    email: string
    sub: string
}

export default defineOAuthGoogleEventHandler({
    async onSuccess(event, { user }: { user: GoogleOAuthUser }) {
        // logger.info('Google OAuth user:', user)
        if (!user.email_verified) {
            logger.error('Google OAuth user does not have a verified email')
            return sendRedirect(
                event,
                `${AUTH_ROUTE}?error=${OAUTH_ERROR_CODES.EMAIL_UNVERIFIED}`,
            )
        }

        const newUser = await updateOrInsertUser({
            email: user.email,
            providerIdKey: 'googleId',
            providerId: user.sub,
        })

        if (!newUser) {
            logger.error('Failed to update or insert user during Google OAuth')
            return sendRedirect(
                event,
                `${AUTH_ROUTE}?error=${OAUTH_ERROR_CODES.DATABASE_ERROR}`,
            )
        }

        await replaceUserSession(
            event,
            {
                user: getUserSessionData(newUser),
            },
            {
                maxAge: sessionDuration.total('seconds'),
            },
        )

        // Check if user needs to create a password
        if (newUser.hashedPassword === null) {
            logger.trace('User needs to create a password after Google OAuth')
            return sendRedirect(event, '/auth/create-password')
        }

        return sendRedirect(event, TASKS_ROUTE)
    },
    // Optional, will return a json error and 401 status code by default
    onError(event, error) {
        logger.error('Google OAuth error:', error)

        // Check if user cancelled the OAuth flow
        if (
            error.message.includes('access_denied')
            || error.message.includes('cancelled')
        ) {
            return sendRedirect(
                event,
                `${AUTH_ROUTE}?error=${OAUTH_ERROR_CODES.OAUTH_CANCELLED}`,
            )
        }

        // Generic error for other cases
        return sendRedirect(
            event,
            `${AUTH_ROUTE}?error=${OAUTH_ERROR_CODES.UNKNOWN_ERROR}`,
        )
    },
})
