import { eq } from 'drizzle-orm'
import { parse } from 'valibot'

import { database } from '~~/server/database/drizzle'
import { users } from '~~/server/database/schema'
import { AuthSchema } from '~~/shared/utils/valibot/user-schema'

export default defineEventHandler(async (event) => {
    const { email } = await getValidatedRouterParams(
        event,
        (params) => parse(AuthSchema, params),
        { decode: true },
    )

    const user = await database.query.users.findFirst({
        where: eq(users.email, email),
    })

    return {
        canSignIn:
            user !== undefined
            && user.isEmailVerified
            && Boolean(user.hashedPassword),
    }
})
