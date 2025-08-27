import { users } from '~~/server/database/schema'
import { createSelectSchema } from 'drizzle-valibot'
import * as v from 'valibot'

export const UserSchema = createSelectSchema(users)

export const AuthSchema = v.strictObject({
    email: v.pipe(
        v.string('Your email must be a string.'),
        v.nonEmpty('Please enter your email.'),
        v.email('The email address is badly formatted.'),
        v.metadata({
            type: 'email',
            autocomplete: 'email',
        }),
    ),
})

export const EmailReadonly = v.strictObject({
    email: v.pipe(
        v.string('Your email must be a string.'),
        v.nonEmpty('Please enter your email.'),
        v.email('The email address is badly formatted.'),
        v.metadata({
            type: 'email',
            autocomplete: 'email',
        }),
        v.readonly(),
    ),
})

export const SignInSchema = v.strictObject(
    v.entriesFromObjects([
        EmailReadonly,
        v.strictObject({
            password: v.pipe(
                v.string('Your password must be a string.'),
                v.nonEmpty('Please enter your password'),
                v.metadata({
                    type: 'password',
                    autocomplete: 'current-password',
                }),
            ),
        }),
    ]),
)
export const CreatePasswordSchema = v.strictObject({
    password: v.pipe(
        v.string('Your password must be a string.'),
        v.minLength(8, 'Your password is too short.'),
        v.maxLength(50, 'Your password is too long.'),
        v.regex(/[a-z]/, 'Your password must contain a lowercase letter.'),
        v.regex(/[A-Z]/, 'Your password must contain an uppercase letter.'),
        v.regex(/[0-9]/, 'Your password must contain a number.'),
        v.metadata({
            type: 'password',
            autocomplete: 'new-password',
        }),
    ),
})

export const VerificationSchema = v.strictObject(
    v.entriesFromObjects([
        EmailReadonly,
        v.strictObject({
            token: v.pipe(
                v.string('Your token must be a string.'),
                v.nonEmpty('Please enter your token.'),
                v.digits('The token contains something other than digits.'),
                v.length(6, 'The token must be 6 digits long.'),
            ),
        }),
    ]),
)
