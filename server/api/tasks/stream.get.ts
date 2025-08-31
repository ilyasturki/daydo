import { parse } from 'valibot'

import type { TaskSSE } from '~~/shared/types/database/task'
import { logger } from '~~/shared/utils/logger'
import { ClientIdSchema } from '~~/shared/utils/valibot/valibot'

// https://nitro.build/guide/websocket#server-sent-events-sse
export default defineEventHandler(async (event) => {
    const { user } = await requireUserSession(event)
    const eventStream = createEventStream(event)

    const query = await getValidatedQuery(event, (q) =>
        parse(ClientIdSchema, q),
    )
    const streamId = query.clientUUID || crypto.randomUUID()

    const sendEvent = async (payload: TaskSSE) => {
        await eventStream.push(JSON.stringify(payload)).catch((error) => {
            logger.error('Failed to push data to SSE client', error)
        })
    }

    useNitroApp().hooks.callHook('tasks:sse:add', user.id, streamId)
    const unregisterHook = useNitroApp().hooks.hook(
        `tasks:sse:event:${streamId}`,
        sendEvent,
    )

    // Send an initial empty message to establish the connection
    // Fixes the issue with some clients not closing the connection properly
    eventStream.push('')

    eventStream.onClosed(async () => {
        unregisterHook()
        useNitroApp().hooks.callHook('tasks:sse:remove', user.id, streamId)
        await eventStream.close()
    })

    return eventStream.send()
})
