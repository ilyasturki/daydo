import database from '@/server/db/database'
import { users, verificationTokens } from '@/server/db/schema'
import { eq } from 'drizzle-orm'
import { Temporal } from 'temporal-polyfill'
import { parse } from 'valibot'
import { UserInsertSchema } from '~/shared/valibot/user-schema'

export default defineEventHandler(async (event) => {
    const userData = await readValidatedBody(event, (body) => {
        return parse(UserInsertSchema, body)
    })
    const user = await fetchOrCreateUser(userData.email)

    const expirationHours = 2
    const verificationToken = await generateVerificationToken(
        user.id,
        expirationHours,
    )

    const url = getRequestURL(event)
    await sendVerificationMail(
        url.origin,
        user.email,
        verificationToken,
        expirationHours,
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

// Generate a unique verification token
async function generateVerificationToken(
    userId: string,
    expirationHours: number,
) {
    const verificationToken = crypto.randomUUID()

    const expiresAtTemporal = Temporal.Now.instant().add({
        hours: expirationHours,
    })
    const expiresAt = expiresAtTemporal.epochSeconds

    // Store token in the database
    await database.insert(verificationTokens).values({
        userId: userId,
        token: verificationToken,
        expiresAt,
    })

    return verificationToken
}
