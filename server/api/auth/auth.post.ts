import database from '@/server/db/database'
import { users } from '@/server/db/schema'
import { eq } from 'drizzle-orm'
import { parse } from 'valibot'
import { UserInsertSchema } from '~/shared/valibot/user-schema'
import { Temporal } from 'temporal-polyfill'

export default defineEventHandler(async (event) => {
    const session = await getUserSession(event)
    logger.log('session', session)

    const userData = await readValidatedBody(event, (body) => {
        return parse(UserInsertSchema, body)
    })
    const user = await fetchOrCreateUser(userData.email)

    const expiration = Temporal.Now.instant()
        .add({
            hours: 2,
        })
        .toZonedDateTimeISO('UTC')
    const verificationToken = await generateVerificationToken(
        user.id,
        expiration,
    )

    const url = getRequestURL(event)
    await sendVerificationMail(
        url.origin,
        user.email,
        verificationToken,
        expiration,
    )

    return { message: 'Verification email sent' }
})

async function fetchOrCreateUser(email: string) {
    const fetchedUser = await database
        .select()
        .from(users)
        .where(eq(users.email, email))
    const user = fetchedUser[0]

    // Return the user if it exists
    // type error because of https://github.com/unjs/db0/issues/96
    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
    if (user) return user

    // Create a new user if it does not exist
    const result = await database
        .insert(users)
        .values({
            email,
        })
        .returning()
    const newUser = result[0]
    return newUser
}
