import { sendRedirect } from 'nuxt/server'

import { updateOrInsertUser } from '~~/server/utils/auth/oauth'
import {
    getUserSessionData,
    sessionDuration,
} from '~~/server/utils/auth/session'
import { logger } from '~~/shared/utils/logger'
import { OAUTH_ERROR_CODES } from '~~/shared/utils/valibot/oauth-schema'

interface GitHubEmail {
    email: string
    verified: boolean
}

export default defineOAuthGitHubEventHandler({
    config: {
        emailRequired: true,
    },
    async onSuccess(event, { user, tokens }) {
        if (user.email === null) {
            logger.error('GitHub OAuth user does not have an email')
            return sendRedirect(
                event,
                `${AUTH_ROUTE}?error=${OAUTH_ERROR_CODES.EMAIL_UNVERIFIED}`,
            )
        }

        // Only /user/emails reports whether an address is verified on GitHub.
        let emails: GitHubEmail[]
        try {
            emails = await $fetch<GitHubEmail[]>(
                'https://api.github.com/user/emails',
                {
                    headers: {
                        'User-Agent': 'daydo',
                        Authorization: `token ${tokens.access_token}`,
                    },
                },
            )
        } catch (error) {
            logger.error('Failed to fetch GitHub OAuth user emails:', error)
            return sendRedirect(
                event,
                `${AUTH_ROUTE}?error=${OAUTH_ERROR_CODES.UNKNOWN_ERROR}`,
            )
        }

        const isEmailVerified = emails.some(
            ({ email, verified }) => email === user.email && verified,
        )
        if (!isEmailVerified) {
            logger.error('GitHub OAuth user does not have a verified email')
            return sendRedirect(
                event,
                `${AUTH_ROUTE}?error=${OAUTH_ERROR_CODES.EMAIL_UNVERIFIED}`,
            )
        }

        const newUser = await updateOrInsertUser({
            email: user.email,
            providerIdKey: 'githubId',
            providerId: user.id,
        })

        if (!newUser) {
            logger.error('Failed to update or insert user during GitHub OAuth')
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
            logger.trace('User needs to create a password after GitHub OAuth')
            return sendRedirect(event, '/auth/create-password')
        }

        return sendRedirect(event, TASKS_ROUTE)
    },
    // Optional, will return a json error and 401 status code by default
    onError(event, error) {
        logger.error('GitHub OAuth error:', error)

        // Check if user cancelled the OAuth flow
        if (
            error.message?.includes('access_denied')
            || error.message?.includes('cancelled')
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
