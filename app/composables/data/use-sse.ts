import { useEventListener, useEventSource } from '@vueuse/core'

import { createLogger } from '~~/shared/utils/create-logger'

const logger = createLogger('use-sse')

export interface UseSSEOptions {
    /**
     * Immediately open the connection when calling this composable
     *
     * @default true
     */
    immediate?: boolean
}

export function useSSE<
    // oxlint-disable-next-line typescript/no-unnecessary-type-parameters
    Data,
>(
    url: MaybeRefOrGetter<string | URL | undefined>,
    onMessage: (event: Data) => void,
    options: UseSSEOptions = {},
) {
    const { immediate } = options

    const {
        status,
        data,
        open: restart,
        close,
        error,
    } = useEventSource<string[], Data>(url, [], {
        immediate,
        autoReconnect: true,
        serializer: {
            read: (rawData) => {
                if (rawData === undefined || rawData.trim() === '') {
                    return undefined
                }

                try {
                    return JSON.parse(rawData)
                } catch (cause) {
                    logger.warn('SSE: failed to parse message', {
                        rawData,
                        cause,
                    })
                    return undefined
                }
            },
        },
    })

    onBeforeUnmount(() => {
        logger.debug('unmount : Closing SSE connection')
        close()
    })
    // Fix for firefox. Otherwise, firefox shows an error message when the page is refreshed
    const cleanUpEventListener = useEventListener('beforeunload', () => {
        logger.debug('unload : Closing SSE connection')
        close()
    })

    watch(error, () => {
        if (error.value) {
            logger.error('SSE Error', error.value)
        }
    })

    watch(data, () => {
        if (data.value === undefined) {
            return
        }
        if (data.value === null) {
            logger.warn('SSE Issue, data is null')
            return
        }
        onMessage(data.value)
    })

    function stop() {
        logger.info('cleanUp : Closing SSE connection')
        close()
        cleanUpEventListener()
    }

    return {
        status,
        restart,
        stop,
    }
}
