import database from '@/server/db/database'
import { tasks } from '@/server/db/schema'
import type { InferInsertModel } from 'drizzle-orm'
import { safeParse } from 'valibot'
import { TaskInsertSchema } from '~/server/db/valibot-schema'

const isPlainObject = (value: unknown): value is Record<string, unknown> => {
    return typeof value === 'object' && value !== null && !Array.isArray(value)
}

type Task = InferInsertModel<typeof tasks>

// Overwrite (or set) userId to current user, whether it's an array or a single object
function forceUserId(body: Task | Task[], userId: string) {
    if (Array.isArray(body)) {
        return body.map((item) => ({
            ...item,
            userId, // forcibly set userId
        }))
    }
    if (isPlainObject(body)) {
        return {
            ...body,
            userId, // forcibly set userId
        }
    }

    throw createError({
        statusCode: 400,
        statusMessage: 'Invalid request body type',
    })
}

export default defineEventHandler(async (event) => {
    const user = await getCurrentUser(event)
    const body = await readBody(event)

    const insertData = forceUserId(body, user.id)

    const result = safeParse(TaskInsertSchema, insertData)
    if (!result.success) {
        throw createError({
            statusCode: 400,
            statusMessage:
                'Invalid request body type. ' + result.issues[0].message,
        })
    }

    // as any because it only seems to accept arrays and not objects
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { success } = await database.insert(tasks).values(insertData as any)

    if (!success) {
        throw createError({
            statusCode: 500,
            statusMessage: 'Failed to create task',
        })
    }

    return { success: true }
})
