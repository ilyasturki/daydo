import type { EventStream } from 'h3'
import { SSETasksPayload } from '../types/sse'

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
export async function broadcastEvent(
    userId: string,
    eventPayload: SSETasksPayload,
) {
    const dataString = JSON.stringify(eventPayload)
    for (const [, sseClient] of sseClients.entries()) {
        if (sseClient.userId !== userId) {
            continue
        }
        await sseClient.stream.push(dataString)
    }
}
