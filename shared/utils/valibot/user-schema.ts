import { createSelectSchema } from 'drizzle-valibot'
import * as v from 'valibot'

import { users } from '~~/server/database/schema'

export const DrizzleUserSchema = createSelectSchema(users)

const EmailSchema = v.pipe(
    v.string('Your email must be a string.'),
    v.nonEmpty('Please enter your email.'),
    v.email('The email address is badly formatted.'),
    v.metadata({
        type: 'email',
        autocomplete: 'email',
    }),
)
const BasePasswordSchema = v.pipe(
    v.string('Your password must be a string.'),
    v.nonEmpty('Please enter your password.'),
)

export const USER_CONSTRAINTS = {
    passwordMinLength: 8,
    passwordMaxLength: 50,
} as const

// The password used to sign in — only needs to be a non-empty string.
const CurrentPasswordSchema = v.pipe(
    BasePasswordSchema,
    v.metadata({
        type: 'password',
        autocomplete: 'current-password',
    }),
)

// A password being created or changed — must satisfy the strength rules.
const NewPasswordSchema = v.pipe(
    BasePasswordSchema,
    v.minLength(
        USER_CONSTRAINTS.passwordMinLength,
        'Your password is too short.',
    ),
    v.maxLength(
        USER_CONSTRAINTS.passwordMaxLength,
        'Your password is too long.',
    ),
    v.regex(/[a-z]/u, 'Your password must contain a lowercase letter.'),
    v.regex(/[A-Z]/u, 'Your password must contain an uppercase letter.'),
    v.regex(/\d/u, 'Your password must contain a number.'),
    v.metadata({
        type: 'password',
        autocomplete: 'new-password',
    }),
)

export const SignInSchema = v.strictObject({
    email: EmailSchema,
    password: CurrentPasswordSchema,
})

// Set a password for the first time (e.g. after signing up with OAuth).
export const CreatePasswordSchema = v.strictObject({
    newPassword: NewPasswordSchema,
})

// Change an existing password — the current password must be confirmed.
export const ChangePasswordSchema = v.strictObject({
    currentPassword: CurrentPasswordSchema,
    newPassword: NewPasswordSchema,
})

// Server-side schema that accepts both the create and change payloads.
export const SetPasswordSchema = v.strictObject({
    currentPassword: v.optional(v.string()),
    newPassword: NewPasswordSchema,
})
