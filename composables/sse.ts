export const useSSE = <T>(
    url: MaybeRefOrGetter<string | URL | undefined>,
    onMessage: (data: T | undefined) => void,
) => {
    const { data, close } = useEventSource(url)
    // Fix for firefox. Otherwise, firefox shows an error message when the page is refreshed
    useEventListener('beforeunload', () => {
        close()
    })

    const parsedData = computed(() => {
        return data.value ? (JSON.parse(data.value) as T) : undefined
    })
    watch(parsedData, () => {
        onMessage(parsedData.value)
    })
}
