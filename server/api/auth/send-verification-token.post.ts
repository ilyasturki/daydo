import { eq } from 'drizzle-orm'
import { parse } from 'valibot'

import { database } from '~~/server/database/drizzle'
import { users } from '~~/server/database/schema'
import { logger } from '~~/shared/utils/logger'
import { AuthSchema } from '~~/shared/utils/valibot/user-schema'

export default defineEventHandler(async (event) => {
    const { email } = await readValidatedBody(event, (body) => {
        return parse(AuthSchema, body)
    })
    const user = await fetchOrCreateUser(email)

    const { token, expiration } = await generateVerificationToken(user.id)

    if (import.meta.dev) {
        logger.info(`Verification token: ${token}`)
        return
    }
    await sendVerificationTokenByMail(event, email, token, expiration)
})

async function fetchOrCreateUser(email: string) {
    const user = await database.query.users.findFirst({
        where: eq(users.email, email),
    })

    // Return the user if it exists
    if (user !== undefined) return user

    // Create a new user if it does not exist
    const [newUser] = await database
        .insert(users)
        .values({
            email,
        })
        .returning()
    if (newUser === undefined) {
        throw createError({
            statusCode: 500,
            statusMessage: 'Failed to create a new user',
        })
    }

    return newUser
}
