import database from '@/server/db/database'
import { users } from '@/server/db/schema'

// https://nitro.build/guide/websocket#server-sent-events-sse
export default defineEventHandler(async (event) => {
    const eventStream = createEventStream(event)

    // Send a users list every seconds
    const interval = setInterval(async () => {
        const data = await database.select().from(users).all()
        await eventStream.push(`data: ${JSON.stringify(data)}\n\n`)
    }, 1000)

    // Cleanup the interval when the connection is terminated or the writer is closed
    eventStream.onClosed(async () => {
        clearInterval(interval)
        await eventStream.close()
    })

    return eventStream.send()
})
