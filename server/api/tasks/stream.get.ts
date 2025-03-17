import { parse } from 'valibot'

// https://nitro.build/guide/websocket#server-sent-events-sse
export default defineEventHandler(async (event) => {
    const { user } = await requireUserSession(event)

    const query = await getValidatedQuery(event, (query) =>
        parse(TaskQuerySchema, query),
    )

    const eventStream = createEventStream(event)

    const clientId = query.clientUUID || crypto.randomUUID()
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
