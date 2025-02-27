import type { SSETasks } from '~/server/types/sse'

export const useSSETasks = (onMessage: (event: SSETasks) => void) => {
    const clientId = useClientId()
    const url = computed(() => {
        const params = new URLSearchParams({ clientUUID: clientId.value })
        return `/api/tasks/stream?${params.toString()}`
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
        onMessage(parsedData.value)
    })
}
