import { parse } from 'valibot'

// export const tasksSSEClients: Map<string, string[]> = new Map()

// https://nitro.build/guide/websocket#server-sent-events-sse
export default defineEventHandler(async (event) => {
    const { user } = await requireUserSession(event)
    const eventStream = createEventStream(event)

    const query = await getValidatedQuery(event, (query) =>
        parse(TaskQuerySchema, query),
    )
    const streamId = query.clientUUID || crypto.randomUUID()

    const sendEvent = async (payload: SSETasks) => {
        logger.info('send event from ', streamId)
        await eventStream.push(JSON.stringify(payload)).catch((error) => {
            logger.error('Failed to push data to SSE client', error)
        })
    }

    useNitroApp().hooks.callHook('tasks:sse:add', user.id, streamId)
    const unregisterHook = useNitroApp().hooks.hook(
        `tasks:sse:event:${streamId}`,
        sendEvent,
    )

    eventStream.onClosed(async () => {
        logger.debug('SSE client closed')
        unregisterHook()
        useNitroApp().hooks.callHook('tasks:sse:remove', user.id, streamId)
        await eventStream.close()
    })

    return eventStream.send()
})
