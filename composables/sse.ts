import type { SSETasksPayloadClient } from '~/server/types/sse'

export const useSSETasks = (
    onMessage: (event: SSETasksPayloadClient) => void,
) => {
    const clientId = crypto.randomUUID()
    console.log('clientId', clientId)
    const url = `/api/tasks/stream/${encodeURIComponent(clientId)}`
    const { data, close } = useEventSource(url)
    // Fix for firefox. Otherwise, firefox shows an error message when the page is refreshed
    useEventListener('beforeunload', () => {
        close()
    })

    const parsedData = computed(() => {
        return data.value ?
                (JSON.parse(data.value) as SSETasksPayloadClient)
            :   undefined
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
