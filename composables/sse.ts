import type { SSETasks } from '~/server/types/sse'

export const useSSETasks = (onMessage: (event: SSETasks) => void) => {
    const clientId = useClientId()
    console.log('clientId', clientId.value)
    const url = computed(() => {
        if (!clientId.value) {
            return undefined
        }

        return `/api/tasks/stream/${encodeURIComponent(clientId.value)}`
    })
    const { data, close } = useEventSource(url)
    // Fix for firefox. Otherwise, firefox shows an error message when the page is refreshed
    useEventListener('beforeunload', () => {
        close()
    })

    const parsedData = computed(() => {
        return data.value ? (JSON.parse(data.value) as SSETasks) : undefined
    })
    watch(parsedData, () => {
        if (!parsedData.value) {
            logger.warn('SSE Issue')
            return
        }
        // if (parsedData.value.clientId === clientId) {
        //     logger.info('Skip SSE event from self')
        //     return
        // }
        onMessage(parsedData.value)
    })
}
