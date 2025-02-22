function showTooltip(element: HTMLElement, label: string) {
    const tooltipStore = useTooltipStore()

    tooltipStore.label.value = label
    tooltipStore.targetRect.value = element.getBoundingClientRect()

    tooltipStore.isVisible.value = true
}

function hideTooltip() {
    const tooltipStore = useTooltipStore()

    tooltipStore.isVisible.value = false
}

export default defineNuxtPlugin((nuxtApp) => {
    nuxtApp.vueApp.directive('tooltip', {
        mounted(element, binding) {
            element._showTooltipHandler = () =>
                showTooltip(element, binding.value)

            element.addEventListener('mouseenter', element._showTooltipHandler)
            element.addEventListener('mousemove', element._showTooltipHandler)
            element.addEventListener('mouseleave', hideTooltip)
        },
        unmounted(element) {
            // Ensure the tooltip is hidden
            hideTooltip()

            // Remove event listeners
            element.removeEventListener(
                'mouseenter',
                element._showTooltipHandler,
            )
            element.removeEventListener(
                'mousemove',
                element._showTooltipHandler,
            )
            element.removeEventListener('mouseleave', hideTooltip)
        },
        updated(_element, binding) {
            // Update the label if it changed
            if (binding.value !== binding.oldValue) {
                useTooltipStore().label.value = binding.value
            }
        },
    })
})
