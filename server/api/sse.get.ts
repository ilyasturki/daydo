// import { createHooks } from 'hookable'
// interface MyHooks {
//     'sse:event': () => void
// }

declare module 'nitropack/types' {
    interface NitroRuntimeHooks {
        [key: `sse:event:${string}`]: () => void
    }
}

export default defineEventHandler(async (event) => {
    // const myHooks = createHooks<MyHooks>()

    const id = crypto.randomUUID()

    const eventStream = createEventStream(event)
    logger.info('SSE connection established', id)

    const sendEvent = async () => {
        await eventStream.push(`Message @ ${new Date().toLocaleTimeString()}`)
    }

    // myHooks.hook('sse:event', sendEvent)
    useNitroApp().hooks.hook(`sse:event:${id}`, sendEvent)

    const interval = setInterval(async () => {
        // myHooks.callHook('sse:event')
        useNitroApp().hooks.callHook(`sse:event:${id}`)
    }, 1000)

    eventStream.onClosed(async () => {
        clearInterval(interval)
        logger.info('SSE connection closed')
        await eventStream.close()
    })

    return eventStream.send()
})
