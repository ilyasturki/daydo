import type { EventStream } from 'h3'

// https://nitro.build/guide/websocket#server-sent-events-sse
export default defineEventHandler(async (event) => {
    const clientId = getRouterParam(event, 'clientId')
    if (!clientId) {
        throw createError({
            statusCode: 400,
            statusMessage: 'ID parameter is missing. Cannot create stream.',
        })
    }

    const eventStream: EventStream = createEventStream(event)

    const user = await getCurrentUser(event)

    addSSEClient(clientId, {
        userId: user.id,
        stream: eventStream,
    })

    eventStream.onClosed(async () => {
        removeSSEClient(clientId)
        await eventStream.close()
    })

    return eventStream.send()
})
