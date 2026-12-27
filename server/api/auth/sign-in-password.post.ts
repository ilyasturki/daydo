import { eq } from 'drizzle-orm'
import { parse } from 'valibot'

import { database } from '~~/server/database/drizzle'
import { users } from '~~/server/database/schema'
import { signIn } from '~~/server/utils/auth/sign-in'
import { rejectForm } from '~~/server/utils/validate'
import { SignInSchema } from '~~/shared/utils/valibot/user-schema'

let dummyPasswordHash: Promise<string> | undefined

export default defineEventHandler(async (event) => {
    rejectForm(event)

    const { email, password } = await readValidatedBody(event, (body) => {
        return parse(SignInSchema, body)
    })

    const user = await database.query.users.findFirst({
        where: eq(users.email, email),
    })

    // Must be a real scrypt hash: verify() skips the work on a malformed one.
    dummyPasswordHash ??= hashPassword(crypto.randomUUID())
    const isPasswordOk = await verifyPassword(
        user?.hashedPassword ?? (await dummyPasswordHash),
        password,
    )
    if (!user || user.hashedPassword === null || !isPasswordOk) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Invalid email or password.',
        })
    }

    await signIn(event, user.id)
})
