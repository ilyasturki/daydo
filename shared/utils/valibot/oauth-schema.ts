import * as v from 'valibot'

// OAuth error codes as constants for consistency
export const OAUTH_ERROR_CODES = {
    EMAIL_UNVERIFIED: 'email_unverified',
    ACCOUNT_LINKED: 'account_linked',
    DATABASE_ERROR: 'database_error',
    OAUTH_CANCELLED: 'oauth_cancelled',
    UNKNOWN_ERROR: 'unknown_error',
} as const

// Valibot schema for OAuth error validation
export const OAuthErrorSchema = v.union([
    v.literal(OAUTH_ERROR_CODES.EMAIL_UNVERIFIED),
    v.literal(OAUTH_ERROR_CODES.ACCOUNT_LINKED),
    v.literal(OAUTH_ERROR_CODES.DATABASE_ERROR),
    v.literal(OAUTH_ERROR_CODES.OAUTH_CANCELLED),
    v.literal(OAUTH_ERROR_CODES.UNKNOWN_ERROR),
])

// Type for validated OAuth error codes
export type OAuthError = v.InferInput<typeof OAuthErrorSchema>

// Error message configuration type
export interface ErrorMessageConfig {
    title: string
    description: string
    icon: string
}

// Type-safe error messages mapping
export const OAUTH_ERROR_MESSAGES: Record<OAuthError, ErrorMessageConfig> = {
    [OAUTH_ERROR_CODES.EMAIL_UNVERIFIED]: {
        title: 'Email not verified',
        description:
            'Please verify your email with your OAuth provider first, then try signing in again.',
        icon: 'alert',
    },
    [OAUTH_ERROR_CODES.ACCOUNT_LINKED]: {
        title: 'Email already in use',
        description:
            'This email belongs to an account linked to another sign-in. Use the one you signed up with.',
        icon: 'alert',
    },
    [OAUTH_ERROR_CODES.DATABASE_ERROR]: {
        title: 'Unable to save account',
        description:
            'There was a problem saving your account. Please try again.',
        icon: 'database',
    },
    [OAUTH_ERROR_CODES.OAUTH_CANCELLED]: {
        title: 'Sign-in cancelled',
        description:
            'You cancelled the sign-in process. Click the button to try again.',
        icon: 'cancel',
    },
    [OAUTH_ERROR_CODES.UNKNOWN_ERROR]: {
        title: 'Something went wrong',
        description: 'An unexpected error occurred. Please try again.',
        icon: 'alert',
    },
}
