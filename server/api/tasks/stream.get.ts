import database from '@/server/db/database'
import { tasks } from '@/server/db/schema'
import { eq } from 'drizzle-orm'
import { logger } from '~/utils/logger'

// https://nitro.build/guide/websocket#server-sent-events-sse
export default defineEventHandler(async (event) => {
    const eventStream = createEventStream(event)

    const user = await getCurrentUser(event)

    const sendTasks = async () => {
        const data = await database
            .select()
            .from(tasks)
            .where(eq(tasks.userId, user.id))
        await eventStream.push(JSON.stringify(data))
    }

    const interval = setInterval(() => {
        sendTasks().catch((error: unknown) => {
            logger.error('SSE: Failed to send tasks', error)
        })
    }, 1000)

    // Cleanup the interval when the connection is terminated or the writer is closed
    eventStream.onClosed(async () => {
        clearInterval(interval)
        await eventStream.close()
    })

    return eventStream.send()
})
