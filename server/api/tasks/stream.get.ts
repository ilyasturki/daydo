import type { TaskSSE } from '~~/shared/types/database/task'
import {
    findSessionUser,
    requireActiveSession,
} from '~~/server/utils/auth/session'
import { logger } from '~~/shared/utils/logger'

// https://nitro.build/guide/websocket#server-sent-events-sse
export default defineEventHandler(async (event) => {
    const clientId = await useServerClientId(event)
    // No await between this check and the hooks below, or a revocation is missed.
    const session = await requireActiveSession(event)
    const { user } = session
    const eventStream = createEventStream(event)

    const streamId = clientId || crypto.randomUUID()

    const sendEvent = async (payload: TaskSSE) => {
        await eventStream.push(JSON.stringify(payload)).catch((error) => {
            logger.error('Failed to push data to SSE client', error)
        })
    }

    void useNitroApp().hooks.callHook('tasks:sse:add', user.id, streamId)
    const unregisterHook = useNitroApp().hooks.hook(
        `tasks:sse:event:${streamId}`,
        sendEvent,
    )
    const unregisterRevoked = useNitroApp().hooks.hook(
        'session:revoked',
        (userId) => {
            if (userId === user.id && !findSessionUser(session)) {
                void eventStream.close()
            }
        },
    )

    // Send an initial empty message to establish the connection
    // Fixes the issue with some clients not closing the connection properly
    void eventStream.push('')

    eventStream.onClosed(async () => {
        unregisterHook()
        unregisterRevoked()
        void useNitroApp().hooks.callHook('tasks:sse:remove', user.id, streamId)
        await eventStream.close()
    })

    return eventStream.send()
})
