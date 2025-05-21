import { max } from 'drizzle-orm'
import { parse } from 'valibot'
import { nullToUndefined } from '@/server/utils/null-to-undefined'

export default defineEventHandler(async (event) => {
    const { user } = await requireUserSession(event)

    // SSE
    const query = await getValidatedQuery(event, (query) =>
        parse(TaskQuerySchema, query),
    )

    // New task added
    const rawBody = await readBody(event)
    const taskPayload = { ...rawBody, userId: user.id }
    const task = parse(TaskInsertSchema, taskPayload)

    if (task.userId !== user.id) {
        throw createError({
            statusCode: 403,
            statusMessage: 'Forbidden',
        })
    }

    const [{ 'max("index")': maxIndex }] = await useDB()
        // There is a bug in drizzle-orm that does not allow to use max() with custom key
        .select({ 'max("index")': max(tasks.index) })
        .from(tasks)
        .where(
            and(
                eq(tasks.userId, user.id),
                eq(tasks.date, task.date),
                eq(tasks.status, task.status),
            ),
        )

    const nextIndex = (maxIndex ?? -1) + 1
    if (task.index !== nextIndex) {
        logger.warn(
            { userId: user.id, got: task.index, want: nextIndex },
            'Out-of-order task index',
        )
        task.index = nextIndex
    }

    logger.debug('task before insert', task)

    const [insertedTask] = await useDB().insert(tasks).values(task).returning()

    broadcastEvent(user.id, {
        action: 'add',
        payload: nullToUndefined(insertedTask),
        clientId: query.clientUUID,
    })

    return { task: insertedTask }
})
