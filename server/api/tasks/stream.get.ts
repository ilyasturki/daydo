// import type { EventStream } from 'h3'
import { parse } from 'valibot'
import { QuerySchema } from '~/shared/valibot/utils'

// https://nitro.build/guide/websocket#server-sent-events-sse
export default defineEventHandler(async (event) => {
    const user = await getCurrentUser(event)
    const query = await getValidatedQuery(event, (query) =>
        parse(QuerySchema, query),
    )

    const eventStream = createEventStream(event)

    const clientId = query.clientUUID || crypto.randomUUID()
    addSSEClient(clientId, {
        userId: user.id,
        stream: eventStream,
    })

    eventStream.onClosed(async () => {
        console.log('SSE client closed', clientId)
        removeSSEClient(clientId)
        await eventStream.close()
    })

    return eventStream.send()
})
