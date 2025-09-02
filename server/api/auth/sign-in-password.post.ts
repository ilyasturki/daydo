import { eq } from 'drizzle-orm'
import { parse } from 'valibot'

import { database } from '~~/server/database/drizzle'
import { users } from '~~/server/database/schema'
import { signIn } from '~~/server/utils/auth/sign-in'
import { SignInSchema } from '~~/shared/utils/valibot/user-schema'

export default defineEventHandler(async (event) => {
    const { email, password } = await readValidatedBody(event, (body) => {
        return parse(SignInSchema, body)
    })

    const user = await database.query.users.findFirst({
        where: eq(users.email, email),
    })
    if (!user) {
        throw createError({
            statusCode: 400,
            statusMessage: 'User does not exist',
        })
    }
    if (!user.isEmailVerified) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Email is not verified',
        })
    }
    if (user.hashedPassword === null) {
        throw createError({
            statusCode: 400,
            statusMessage: 'User does not have a password',
        })
    }

    const isPasswordOk = await verifyPassword(user.hashedPassword, password)
    if (!isPasswordOk) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Incorrect password',
        })
    }

    await signIn(event, user.id)
})
