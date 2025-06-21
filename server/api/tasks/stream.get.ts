import { parse } from 'valibot'

declare module 'nitropack/types' {
    interface NitroRuntimeHooks {
        [key: `sse:tasks:event:${string}`]: (payload: SSETasks) => void
    }
}

const totalClients = 0

const sseClients: Map<string, string[]> = new Map()

// https://nitro.build/guide/websocket#server-sent-events-sse
export default defineEventHandler(async (event) => {
    const { user } = await requireUserSession(event)

    const query = await getValidatedQuery(event, (query) =>
        parse(TaskQuerySchema, query),
    )

    const eventStream = createEventStream(event)

    const clientId = query.clientUUID || crypto.randomUUID()

    const existingClients = sseClients.get(user.id) || []
    sseClients.set(user.id, [clientId, ...existingClients])
    logger.info(
        `Added SSE client '${clientId}'.\nTotal SSE clients: ${totalClients}`,
    )

    const sendEvent = async (payload: SSETasks) => {
        await eventStream.push(JSON.stringify(payload)).catch((error) => {
            logger.error('Failed to push data to SSE client', error)
        })
    }

    useNitroApp().hooks.hook(`sse:tasks:event:${clientId}`, sendEvent)

    // addSSEClient(clientId, {
    //     userId: user.id,
    //     stream: eventStream,
    // })

    eventStream.onClosed(async () => {
        // removeSSEClient(clientId)
        logger.info(
            `Removed SSE client '${clientId}'.\nRemaining clients: ${totalClients}`,
        )
        useNitroApp().hooks.removeHook(`sse:tasks:event:${clientId}`, sendEvent)
        await eventStream.close()
    })

    return eventStream.send()
})
