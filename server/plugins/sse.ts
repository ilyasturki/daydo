declare module 'nitropack/types' {
    interface NitroRuntimeHooks {
        'tasks:sse:add': (userId: string, clientId: string) => void
        'tasks:sse:remove': (userId: string, clientId: string) => void
        'tasks:sse:broadcast': (userId: string, payload: SSETasks) => void
        // String contains the client UUID
        [key: `tasks:sse:event:${string}`]: (payload: SSETasks) => void
    }
}

export default defineNitroPlugin((nitroApp) => {
    const tasksSSEClients: Map<string, string[]> = new Map()

    function addSSEClient(userId: string, clientId: string) {
        if (tasksSSEClients.has(userId)) {
            tasksSSEClients.get(userId)?.push(clientId)
        } else {
            tasksSSEClients.set(userId, [clientId])
        }
        logger.info(`Added SSE client for user '${userId}': ${clientId}`)
    }
    function removeSSEClient(userId: string, clientId: string) {
        if (tasksSSEClients.has(userId)) {
            const clients = tasksSSEClients.get(userId) || []
            const updatedClients = clients.filter((id) => id !== clientId)
            if (updatedClients.length > 0) {
                tasksSSEClients.set(userId, updatedClients)
            } else {
                tasksSSEClients.delete(userId)
            }
            logger.info(`Removed SSE client for user '${userId}': ${clientId}`)
        }
    }
    function broadcastEvent(userId: string, eventPayload: SSETasks) {
        const clients = tasksSSEClients.get(userId) || []
        for (const clientId of clients) {
            nitroApp.hooks.callHook(`tasks:sse:event:${clientId}`, eventPayload)
        }
        logger.info(
            `Broadcasted event to ${clients.length} clients for user '${userId}'`,
        )
    }

    nitroApp.hooks.hook('tasks:sse:add', addSSEClient)
    nitroApp.hooks.hook('tasks:sse:remove', removeSSEClient)
    nitroApp.hooks.hook('tasks:sse:broadcast', broadcastEvent)
})
