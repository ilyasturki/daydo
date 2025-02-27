import type { EventStream } from 'h3'
import type { SSETasks } from '../types/sse'

type SSEClient = { userId: string; stream: EventStream }
const sseClients: Map<string, SSEClient> = new Map()

/**
 * Adds a new client (SSE connection) to the list.
 */
export function addSSEClient(streamId: string, sseClient: SSEClient) {
    if (sseClients.has(streamId)) {
        logger.warn(`SSE client already exists: ${streamId}`)
    }

    sseClients.set(streamId, sseClient)
    logger.info(
        `Added SSE client. Total clients: ${sseClients.size.toString()}`,
    )
}

/**
 * Removes a client (SSE connection) from the list.
 */
export function removeSSEClient(streamId: string) {
    sseClients.delete(streamId)
    logger.info(
        `Removed SSE client. Remaining clients: ${sseClients.size.toString()}`,
    )
}

/**
 * Broadcasts a JSON-encoded payload to all connected clients.
 */
export function broadcastEvent(userId: string, eventPayload: SSETasks) {
    for (const [, sseClient] of sseClients.entries()) {
        if (sseClient.userId !== userId) {
            continue
        }
        sseClient.stream
            .push(JSON.stringify(eventPayload))
            .catch((error: unknown) => {
                logger.error('Failed to push data to SSE client', error)
            })
    }
}
