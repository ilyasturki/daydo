import { skipHydrate } from 'pinia'

export const useTooltipStore = defineStoreComposable('tooltip', () => {
    const label = ref('')
    const target = ref<HTMLElement | undefined>(undefined)
    const targetRect = ref<DOMRect | undefined>(undefined)

    const isVisible = ref(false)
    const delayShowMs = 700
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

    function show(_label: string, _target: HTMLElement) {
        label.value = _label
        target.value = _target
        targetRect.value = _target.getBoundingClientRect()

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

    function hasSameTarget(element: HTMLElement) {
        return target.value === element
    }
    async function updateLabel(newLabel: string) {
        label.value = newLabel
        await nextTick()
        targetRect.value = target.value?.getBoundingClientRect()
    }

    return {
        isVisible: isVisibleDebounced,
        // Issue with readonly pinia: https://github.com/vuejs/pinia/issues/2701
        // So skipHydrate is used to avoid the issue
        label: skipHydrate(readonly(label)),
        targetRect: skipHydrate(readonly(targetRect)),

        show,
        hide,
        forceHide,

        hasSameTarget,
        updateLabel,
    }
})
