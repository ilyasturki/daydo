export const useTooltipStore = defineStoreComposable('tooltip', () => {
    return {
        isVisible: ref(false),
        label: ref(''),
        targetRect: ref<DOMRect | undefined>(undefined),
    }
})
