<script setup lang="ts">
const { isVisible, label, targetRect } = useTooltipStore()

const tooltip = useTemplateRef('tooltip')
const { width: tooltipWidth } = useElementBounding(tooltip)

const isVisibleDebounced = refDebounced(isVisible, 600)

const position = computed(() => {
    if (!targetRect.value) {
        return {
            left: 0,
            top: 0,
        }
    }

    // Bottom center
    let left =
        targetRect.value.left
        + targetRect.value.width / 2
        - tooltipWidth.value / 2
        + window.scrollX
    const top = targetRect.value.bottom + window.scrollY

    // Ensure tooltip does not overflow on the left side
    if (left < 0) {
        left = 0
    }

    return {
        left,
        top,
    }
})
</script>

<template>
    <Teleport to="body">
        <Transition name="fade">
            <div
                v-if="isVisibleDebounced"
                ref="tooltip"
                class="tooltip border-surface-300 bg-surface-100 text-surface-900 pointer-events-none absolute z-50 m-1 rounded border p-2 text-sm shadow"
            >
                {{ label }}
            </div>
        </Transition>
    </Teleport>
</template>

<style scoped>
.tooltip {
    left: v-bind('`${position.left}px`');
    top: v-bind('`${position.top}px`');
}

.fade-enter-active,
.fade-leave-active {
    @apply transition-opacity;
}
.fade-enter-from,
.fade-leave-to {
    @apply opacity-0;
}
</style>
