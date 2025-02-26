import type { SSETasksPayload } from '~/server/types/sse'

export const useSSE = (
    url: MaybeRefOrGetter<string | URL | undefined>,
    onMessage: (event: SSETasksPayload) => void,
) => {
    const { data, close } = useEventSource(url)
    // Fix for firefox. Otherwise, firefox shows an error message when the page is refreshed
    useEventListener('beforeunload', () => {
        close()
    })

    const parsedData = computed(() => {
        return data.value ?
                (JSON.parse(data.value) as SSETasksPayload)
            :   undefined
    })
    watch(parsedData, () => {
        if (!parsedData.value) {
            logger.warn('SSE Issue')
            return
        }
        onMessage(parsedData.value)
    })
}
