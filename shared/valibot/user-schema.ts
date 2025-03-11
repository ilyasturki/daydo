import * as v from 'valibot'

const UserSchema = {
    email: v.pipe(
        v.string('Your email must be a string.'),
        v.nonEmpty('Please enter your email.'),
        v.email('The email address is badly formatted.'),
        v.metadata({
            autocomplete: 'email',
        }),
    ),
}
const TokenSchema = {
    token: v.pipe(
        v.string('Your token must be a string.'),
        v.nonEmpty('Please enter your token.'),
        v.digits('The token contains something other than digits.'),
        v.length(6, 'The token must be 6 digits long.'),
    ),
}

// export const UserInsertSchema = createInsertSchema(users, UserSchema)
export const EmailObjectSchema = v.object(UserSchema)
export const VerificationSchema = v.object({
    ...UserSchema,
    ...TokenSchema,
})
