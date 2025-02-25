export const useSSE = (
    url: MaybeRefOrGetter<string | URL | undefined>,
    onMessage: (data: any) => void,
) => {
    const { data, close } = useEventSource(url)
    // Fix for firefox. Otherwise, firefox shows an error message when the page is refreshed
    useEventListener('beforeunload', () => {
        close()
    })

    const parsedData = computed(() => {
        return data.value ? JSON.parse(data.value) : []
    })
    watch(parsedData, () => {
        onMessage(parsedData.value)
    })
}
