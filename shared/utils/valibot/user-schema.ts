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
    v.nonEmpty('Please enter your password'),
)

export const AuthSchema = v.strictObject({
    email: EmailSchema,
})
export const SignInSchema = v.strictObject({
    email: EmailSchema,
    password: v.pipe(
        BasePasswordSchema,
        v.metadata({
            type: 'password',
            autocomplete: 'current-password',
        }),
    ),
})

export const USER_CONSTRAINTS = {
    passwordMinLength: 8,
    passwordMaxLength: 50,
    tokenLength: 6,
} as const

export const CreatePasswordSchema = v.strictObject({
    password: v.pipe(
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
    ),
})

export const VerificationSchema = v.strictObject({
    email: v.pipe(EmailSchema, v.readonly()),
    token: v.pipe(
        v.string('Your token must be a string.'),
        v.nonEmpty('Please enter your token.'),
        v.digits('The token contains something other than digits.'),
        v.length(
            USER_CONSTRAINTS.tokenLength,
            'The token must be 6 digits long.',
        ),
    ),
})
