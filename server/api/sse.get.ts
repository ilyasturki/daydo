// import { createHooks } from 'hookable'
// interface MyHooks {
//     'sse:event': () => void
// }
// const myHooks = createHooks<MyHooks>()

declare module 'nitropack/types' {
    interface NitroRuntimeHooks {
        'sse:event': () => void
    }
}

export default defineEventHandler(async (event) => {
    const eventStream = createEventStream(event)

    const sendEvent = async () => {
        await eventStream.push(`Message @ ${new Date().toLocaleTimeString()}`)
    }

    // myHooks.hook('sse:event', sendEvent)
    useNitroApp().hooks.hook('sse:event', sendEvent)

    const interval = setInterval(async () => {
        // myHooks.callHook('sse:event')
        useNitroApp().hooks.callHook('sse:event')
    }, 1000)

    eventStream.onClosed(async () => {
        clearInterval(interval)
        await eventStream.close()
    })

    return eventStream.send()
})
