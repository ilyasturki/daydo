import type { EventStream } from 'h3'
import { SSETasksPayloadClient, SSETasksPayloadServer } from '../types/sse'

type SSEClient = { userId: string; stream: EventStream }
const sseClients: Map<string, SSEClient> = new Map()

/**
 * Adds a new client (SSE connection) to the list.
 */
export function addSSEClient(streamId: string, sseClient: SSEClient) {
    sseClients.set(streamId, sseClient)
}

/**
 * Removes a client (SSE connection) from the list.
 */
export function removeSSEClient(streamId: string) {
    sseClients.delete(streamId)
}

/**
 * Broadcasts a JSON-encoded payload to all connected clients.
 */
export function broadcastEvent(
    userId: string,
    eventPayload: SSETasksPayloadServer,
) {
    for (const [clientId, sseClient] of sseClients.entries()) {
        if (sseClient.userId !== userId) {
            continue
        }

        const data: SSETasksPayloadClient = {
            ...eventPayload,
            clientId,
        }
        sseClient.stream.push(JSON.stringify(data)).catch((error: unknown) => {
            logger.error('Failed to push data to SSE client', error)
        })
    }
}
