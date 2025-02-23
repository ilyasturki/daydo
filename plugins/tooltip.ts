function showTooltip(element: HTMLElement, label: string) {
    const tooltipStore = useTooltipStore()

    tooltipStore.label.value = label
    tooltipStore.targetRect.value = element.getBoundingClientRect()

    tooltipStore.show()
}

function hideTooltip() {
    const tooltipStore = useTooltipStore()
    tooltipStore.hide()
}
function forceHideTooltip() {
    const tooltipStore = useTooltipStore()
    tooltipStore.forceHide()
}

export default defineNuxtPlugin((nuxtApp) => {
    nuxtApp.vueApp.directive('tooltip', {
        mounted(el, binding) {
            el._showTooltipHandler = () => showTooltip(el, binding.value)

            el.addEventListener('click', forceHideTooltip)
            el.addEventListener('mouseenter', el._showTooltipHandler)
            el.addEventListener('mouseleave', hideTooltip)
            el.addEventListener('focus', el._showTooltipHandler)
            el.addEventListener('blur', forceHideTooltip)
            el.addEventListener('touchstart', el._showTooltipHandler)
            el.addEventListener('touchend', hideTooltip)
            el.addEventListener('touchcancel', hideTooltip)
        },
        unmounted(el) {
            // Ensure the tooltip is hidden
            hideTooltip()

            // Remove event listeners
            el.removeEventListener('click', forceHideTooltip)
            el.removeEventListener('mouseenter', el._showTooltipHandler)
            el.removeEventListener('mouseleave', hideTooltip)
            el.removeEventListener('focus', el._showTooltipHandler)
            el.removeEventListener('blur', forceHideTooltip)
            el.removeEventListener('touchstart', el._showTooltipHandler)
            el.removeEventListener('touchend', hideTooltip)
            el.removeEventListener('touchcancel', hideTooltip)
        },
        updated(_element, binding) {
            // Update the label if it changed
            if (binding.value !== binding.oldValue) {
                useTooltipStore().label.value = binding.value
            }
        },
    })
})
