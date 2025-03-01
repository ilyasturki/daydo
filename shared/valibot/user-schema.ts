import * as v from 'valibot'
import { users } from '@/server/db/schema'
import { createInsertSchema } from 'drizzle-valibot'

const UserSchema = {
    email: v.pipe(
        v.string('Your email must be a string.'),
        v.nonEmpty('Please enter your email.'),
        v.email('The email address is badly formatted.'),
    ),
}
export const UserInsertSchema = createInsertSchema(users, UserSchema)
