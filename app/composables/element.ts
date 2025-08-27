import type { MaybeComputedElementRef } from '@vueuse/core'

export const useElementCompleteVisibility = (
    element: MaybeComputedElementRef,
) => {
    const isFullyVisible = ref(false)
    useIntersectionObserver(
        element,
        ([entry]) => {
            isFullyVisible.value = entry?.isIntersecting || false
        },
        {
            threshold: 1.0, // 1.0 means 100% of the element is in view
        },
    )

    return isFullyVisible
}
