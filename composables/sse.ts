export const useSSE = <T>(
    url: MaybeRefOrGetter<string | URL | undefined>,
    onMessage: (event: T) => void,
) => {
    logger.info('SSE:Created')

    const { data, close, error } = useEventSource(url)

    // onMounted(() => {
    //     logger.info('SSE:Mounted')
    //     if (status.value === 'CLOSED') {
    //         logger.log('mount : Re-opening SSE connection', url)
    //         open()
    //     }
    // })
    // onUnmounted(() => {
    //     logger.log('unmount : Closing SSE connection')
    //     close()
    // })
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

    const parsedData = computed(() => {
        return data.value ? (JSON.parse(data.value) as T) : undefined
    })
    watch(parsedData, () => {
        if (!parsedData.value) {
            logger.warn('SSE Issue')
            return
        }
        onMessage(parsedData.value)
    })
}
