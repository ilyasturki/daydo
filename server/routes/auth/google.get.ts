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

const GOOGLE_OAUTH_STATE_COOKIE = 'daydo-google-oauth-state'
const GOOGLE_OAUTH_STATE_MAX_AGE_SECONDS = 60 * 10

const googleOAuthOptions = {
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
} satisfies Parameters<typeof defineOAuthGoogleEventHandler>[0]

const handleGoogleCallback = defineOAuthGoogleEventHandler(googleOAuthOptions)

// nuxt-auth-utils' Google handler neither generates nor verifies `state`.
export default defineEventHandler((event) => {
    const { code, state } = getQuery(event)

    if (!code) {
        const expectedState = crypto.randomUUID()
        setCookie(event, GOOGLE_OAUTH_STATE_COOKIE, expectedState, {
            httpOnly: true,
            secure: !import.meta.dev,
            sameSite: 'lax',
            maxAge: GOOGLE_OAUTH_STATE_MAX_AGE_SECONDS,
        })
        return defineOAuthGoogleEventHandler({
            ...googleOAuthOptions,
            config: { authorizationParams: { state: expectedState } },
        })(event)
    }

    const expectedState = getCookie(event, GOOGLE_OAUTH_STATE_COOKIE)
    deleteCookie(event, GOOGLE_OAUTH_STATE_COOKIE)
    if (!expectedState || state !== expectedState) {
        logger.error('Google OAuth state mismatch')
        return sendRedirect(
            event,
            `${AUTH_ROUTE}?error=${OAUTH_ERROR_CODES.UNKNOWN_ERROR}`,
        )
    }

    return handleGoogleCallback(event)
})
