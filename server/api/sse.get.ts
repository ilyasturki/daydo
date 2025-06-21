// // import { createHooks } from 'hookable'
// // interface MyHooks {
// //     'sse:event': () => void
// // }

// declare module 'nitropack/types' {
//     interface NitroRuntimeHooks {
//         [key: `sse:event:${string}`]: () => void
//     }
// }

// const idsList: string[] = []

// export default defineEventHandler(async (event) => {
//     // const myHooks = createHooks<MyHooks>()

//     const id = crypto.randomUUID()

//     const eventStream = createEventStream(event)
//     logger.info('SSE connection established', id)

//     const sendEvent = async () => {
//         await eventStream.push(`Message @ ${new Date().toLocaleTimeString()}`)
//     }

//     idsList.push(id)
//     useNitroApp().hooks.hook(`sse:event:${id}`, sendEvent)

//     const interval = setInterval(async () => {
//         // useNitroApp().hooks.callHook(`sse:event:${id}`)
//         logger.info('Sending event to all clients')
//         for (const hookId of idsList) {
//             logger.info('send event to', hookId)
//             await useNitroApp().hooks.callHook(`sse:event:${hookId}`)
//         }
//     }, 1000)

//     eventStream.onClosed(async () => {
//         clearInterval(interval)
//         idsList.splice(idsList.indexOf(id), 1)
//         useNitroApp().hooks.removeHook(`sse:event:${id}`, sendEvent)
//         await eventStream.close()
//     })

//     return eventStream.send()
// })

import { createHooks } from 'hookable'
interface MyHooks {
    [key: `sse:event:${string}`]: () => void
}

declare module 'nitropack/types' {
    interface NitroRuntimeHooks {
        [key: `sse:event:${string}`]: () => void
    }
}

const myHooks = createHooks<MyHooks>()
export default defineEventHandler(async (event) => {
    const id = crypto.randomUUID()

    const eventStream = createEventStream(event)
    logger.info('SSE connection established', id)

    const sendEvent = async () => {
        await eventStream.push(`Message @ ${new Date().toLocaleTimeString()}`)
    }

    myHooks.hook(`sse:event:${id}`, sendEvent)

    const interval = setInterval(async () => {
        await myHooks.callHook(`sse:event:${id}`)
    }, 1000)

    eventStream.onClosed(async () => {
        logger.info('SSE connection closed', id)
        clearInterval(interval)
        myHooks.removeHook(`sse:event:${id}`, sendEvent)
        await eventStream.close()
    })

    return eventStream.send()
})
