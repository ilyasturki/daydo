import type { TaskSSE } from '~~/shared/types/database/task'

const logger = createLogger({ tag: 'sse-plugin', level: LogLevels.warn })

export default defineNitroPlugin((nitroApp) => {
    const sseClients = new Map<string, string[]>()

    function addSSEClient(userId: string, clientId: string) {
        if (sseClients.has(userId)) {
            sseClients.get(userId)?.push(clientId)
        } else {
            sseClients.set(userId, [clientId])
        }
        logger.info(`Added SSE client for user '${userId}': ${clientId}`)
    }
    function removeSSEClient(userId: string, clientId: string) {
        if (sseClients.has(userId)) {
            const clients = sseClients.get(userId) || []
            const updatedClients = clients.filter((id) => id !== clientId)
            if (updatedClients.length > 0) {
                sseClients.set(userId, updatedClients)
            } else {
                sseClients.delete(userId)
            }
            logger.info(`Removed SSE client for user '${userId}': ${clientId}`)
        }
    }
    function broadcastEvent(userId: string, eventPayload: TaskSSE) {
        const clients = sseClients.get(userId) || []
        for (const clientId of clients) {
            void nitroApp.hooks.callHook(
                `tasks:sse:event:${clientId}`,
                eventPayload,
            )
        }
    }

    nitroApp.hooks.hook('tasks:sse:add', addSSEClient)
    nitroApp.hooks.hook('tasks:sse:remove', removeSSEClient)
    nitroApp.hooks.hook('tasks:sse:broadcast', broadcastEvent)
})
