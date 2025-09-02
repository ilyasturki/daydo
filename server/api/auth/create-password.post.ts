import { eq } from 'drizzle-orm'
import { parse } from 'valibot'

import { database } from '~~/server/database/drizzle'
import { users } from '~~/server/database/schema'
import { CreatePasswordSchema } from '~~/shared/utils/valibot/user-schema'

export default defineEventHandler(async (event) => {
    const { user } = await requireUserSession(event)

    const { password } = await readValidatedBody(event, (body) => {
        return parse(CreatePasswordSchema, body)
    })

    const userRecord = await database.query.users.findFirst({
        where: eq(users.id, user.id),
    })
    if (!userRecord) {
        throw createError({
            statusCode: 500,
            statusMessage: 'Cannot find user in database',
        })
    }
    if (!userRecord.isEmailVerified) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Email is not verified',
        })
    }
    // if (userRecord.hashedPassword) {
    //     throw createError({
    //         statusCode: 400,
    //         statusMessage: 'User already has a password',
    //     })
    // }

    const hashedPassword = await hashPassword(password)
    await database
        .update(users)
        .set({ hashedPassword })
        .where(eq(users.id, userRecord.id))
})
