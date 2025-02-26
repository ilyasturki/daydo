function showTooltip(label: string, element: HTMLElement) {
    const tooltipStore = useTooltipStore()
    tooltipStore.show(label, element)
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
        mounted(el: HTMLElement, binding: { value: string }) {
            el._showTooltipHandler = () => showTooltip(binding.value, el)

            el.addEventListener('click', forceHideTooltip)
            el.addEventListener('mouseenter', el._showTooltipHandler)
            el.addEventListener('mouseleave', hideTooltip)
            el.addEventListener('focus', el._showTooltipHandler)
            el.addEventListener('blur', forceHideTooltip)
            el.addEventListener('touchstart', el._showTooltipHandler)
            el.addEventListener('touchend', hideTooltip)
            el.addEventListener('touchcancel', hideTooltip)
        },
        unmounted(el: HTMLElement) {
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
        updated(el, binding) {
            if (binding.value === binding.oldValue) {
                // If the value hasn't changed, do nothing
                return
            }

            const tooltipStore = useTooltipStore()

            if (!tooltipStore.hasSameTarget(el)) {
                // If the element is not the target, do nothing
                return
            }
            tooltipStore.updateLabel(binding.value)
        },
    })
})
