import type { SSETasks } from '@/server/types/sse'

export const useSSETasks = (onMessage: (event: SSETasks) => void) => {
    const clientId = useClientId()
    const url = computed(() => {
        const params = new URLSearchParams({ clientUUID: clientId.value })
        return `/api/tasks/stream?${params.toString()}`
    })
    const { data, close, error } = useEventSource(url)
    // const source = new EventSource(url.value)
    // const close = () => {
    //     source.close()
    // }
    // const data = ref<string | null>(null)

    // Fix for firefox. Otherwise, firefox shows an error message when the page is refreshed
    useEventListener('beforeunload', () => {
        logger.log('Closing SSE connection')
        close()
    })
    // useEventListener('unload', () => {
    //     logger.log('Closing SSE connection')
    //     close()
    // })
    // TODO it's better to use onBeforeUnmount I think
    // onBeforeUnmount(() => {
    //     logger.log('Closing SSE connection')
    //     close()
    // })

    watch(error, () => {
        if (error.value) {
            logger.error('SSE Error', error.value)
        }
    })

    const parsedData = computed(() => {
        return data.value ? (JSON.parse(data.value) as SSETasks) : undefined
    })
    watch(parsedData, () => {
        if (!parsedData.value) {
            logger.warn('SSE Issue')
            return
        }
        onMessage(parsedData.value)
    })
}
