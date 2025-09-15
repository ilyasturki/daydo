import { useEventListener, useEventSource } from '@vueuse/core'

const logger = createLogger({ level: LogLevels.warn })

export function useSSE<T>(
    url: MaybeRefOrGetter<string | URL | undefined>,
    onMessage: (event: T) => void,
) {
    const { data, close, error } = useEventSource<string[], T>(url)

    onBeforeUnmount(() => {
        logger.log('unmount : Closing SSE connection')
        close()
    })
    // Fix for firefox. Otherwise, firefox shows an error message when the page is refreshed
    useEventListener('beforeunload', () => {
        logger.log('unload : Closing SSE connection')
        close()
    })

    watch(error, () => {
        if (error.value) {
            logger.error('SSE Error', error.value)
        }
    })

    // const parsedData = computed(() => {
    //     return data.value === undefined ?
    //             undefined
    //         :   (JSON.parse(data.value) as T)
    // })
    watch(data, () => {
        if (data.value === null) {
            logger.warn('SSE Issue')
            return
        }
        onMessage(data.value)
    })
}
