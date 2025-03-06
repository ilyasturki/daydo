import * as v from 'valibot'

const UserSchema = {
    email: v.pipe(
        v.string('Your email must be a string.'),
        v.nonEmpty('Please enter your email.'),
        v.email('The email address is badly formatted.'),
    ),
}
// export const UserInsertSchema = createInsertSchema(users, UserSchema)
export const UserInsertSchema = v.object(UserSchema)
