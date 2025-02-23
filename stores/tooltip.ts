export const useTooltipStore = defineStoreComposable('tooltip', () => {
    const label = ref('')
    const targetRect = ref<DOMRect | undefined>(undefined)

    const isVisible = ref(false)
    const delayShowMs = 1000
    const delayHideMs = 500
    let visibleTimeoutId: NodeJS.Timeout | undefined
    const isVisibleDebounced = computed({
        get: () => isVisible.value,
        set: (value) => {
            // If there is already a scheduled timeout, clear it to avoid unexpected behavior.
            if (visibleTimeoutId) {
                clearTimeout(visibleTimeoutId)
            }

            const delay = value ? delayShowMs : delayHideMs

            // Schedule a new timeout to update the visibility after the specified delay.
            visibleTimeoutId = setTimeout(() => {
                isVisible.value = value
            }, delay)
        },
    })

    function show() {
        isVisibleDebounced.value = true
    }
    function hide() {
        isVisibleDebounced.value = false
    }
    function forceHide() {
        // Clear the scheduled timeout to avoid unexpected behavior.
        if (visibleTimeoutId) {
            clearTimeout(visibleTimeoutId)
        }
        isVisible.value = false
    }

    return {
        isVisible: isVisibleDebounced,
        label,
        targetRect,

        show,
        hide,
        forceHide,
    }
})
