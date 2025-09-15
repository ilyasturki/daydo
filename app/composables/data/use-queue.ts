import { useDebounceFn } from '@vueuse/core'

import { logger } from '~~/shared/utils/logger'

interface UpdateBase {
    id?: string
    createdAt?: string
    updatedAt?: string
    userId?: string
}

export function useQueue<TUpdate extends UpdateBase>() {
    const updateQueue = new Map<string, TUpdate>()
    const currentErrorHandlers = new Set<(error: unknown) => void>()

    async function flushUpdate(
        patch: (payload: { id: string; fields: TUpdate }) => Promise<unknown>,
    ) {
        if (updateQueue.size === 0) {
            logger.warn('No items to patch')
            return
        }

        const errorHandlersForThisFlush = new Set(currentErrorHandlers)
        currentErrorHandlers.clear()

        try {
            await Promise.all(
                [...updateQueue.entries()].map(([id, fields]) =>
                    patch({ id, fields }),
                ),
            )
        } catch (error) {
            // Notify error handlers for this specific flush
            for (const handler of errorHandlersForThisFlush) {
                try {
                    handler(error)
                } catch (handlerError) {
                    logger.error('Error in queue error handler', handlerError)
                }
            }
            throw error
        } finally {
            updateQueue.clear()
        }
    }
    const delayMs = 500
    const flushUpdatesDebounced = useDebounceFn(flushUpdate, delayMs, {
        maxWait: 2000,
    })

    function updateQueueAdd(id: string, fields: TUpdate) {
        if (updateQueue.has(id)) {
            const existingFields = updateQueue.get(id)
            updateQueue.set(id, { ...existingFields, ...fields })
            return
        }

        updateQueue.set(id, fields)
    }

    function queueUpdate(
        { id, fields }: { id: string; fields: TUpdate },
        patch: (payload: { id: string; fields: TUpdate }) => Promise<unknown>,
        onError?: (error: unknown) => void,
    ) {
        updateQueueAdd(id, fields)

        // Register error handler for the next flush
        if (onError) {
            currentErrorHandlers.add(onError)
        }

        void flushUpdatesDebounced(patch)
    }

    return {
        queueUpdate,
    }
}
