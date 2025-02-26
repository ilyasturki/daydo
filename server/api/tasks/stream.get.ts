import type { EventStream } from 'h3'

// https://nitro.build/guide/websocket#server-sent-events-sse
export default defineEventHandler(async (event) => {
    const eventStream: EventStream = createEventStream(event)

    const user = await getCurrentUser(event)

    const streamId = crypto.randomUUID()
    addSSEClient(streamId, {
        userId: user.id,
        stream: eventStream,
    })

    eventStream.onClosed(async () => {
        removeSSEClient(streamId)
        await eventStream.close()
    })

    return eventStream.send()
})
