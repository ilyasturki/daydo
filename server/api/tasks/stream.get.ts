import database from '@/server/db/database'
import { tasks } from '@/server/db/schema'

// https://nitro.build/guide/websocket#server-sent-events-sse
export default defineEventHandler(async (event) => {
    const eventStream = createEventStream(event)

    // Send initial data
    // const initialData = await database.select().from(tasks).all()
    // eventStream.push(`${JSON.stringify(initialData)}`)

    // Send a tasks list every seconds
    const interval = setInterval(async () => {
        const data = await database.select().from(tasks).all()
        await eventStream.push(`${JSON.stringify(data)}`)
    }, 1000)

    // Cleanup the interval when the connection is terminated or the writer is closed
    eventStream.onClosed(async () => {
        clearInterval(interval)
        await eventStream.close()
    })

    return eventStream.send()
})
