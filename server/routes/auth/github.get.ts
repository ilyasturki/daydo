import { sendRedirect } from 'nuxt/server'

import { findOrCreateUser } from '~~/server/utils/auth/oauth'
import { signIn } from '~~/server/utils/auth/sign-in'
import { logger } from '~~/shared/utils/logger'
import { OAUTH_ERROR_CODES } from '~~/shared/utils/valibot/oauth-schema'

interface GitHubEmail {
    email: string
    primary: boolean
    verified: boolean
}

export default defineOAuthGitHubEventHandler({
    config: {
        scope: ['user:email'],
    },
    async onSuccess(event, { user, tokens }) {
        let emails: GitHubEmail[]
        try {
            emails = await $fetch<GitHubEmail[]>(
                'https://api.github.com/user/emails?per_page=100',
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

        const [email, ...otherEmails] = emails
            .filter(({ verified }) => verified)
            .toSorted((a, b) => Number(b.primary) - Number(a.primary))
            .map((entry) => entry.email)
        if (email === undefined) {
            logger.error('GitHub OAuth user does not have a verified email')
            return sendRedirect(
                event,
                `${AUTH_ROUTE}?error=${OAUTH_ERROR_CODES.EMAIL_UNVERIFIED}`,
            )
        }

        const result = await findOrCreateUser({
            emails: [email, ...otherEmails],
            providerIdKey: 'githubId',
            providerId: user.id,
        })
        if ('error' in result) {
            return sendRedirect(event, `${AUTH_ROUTE}?error=${result.error}`)
        }
        const newUser = result.user

        await signIn(event, newUser.id)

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
