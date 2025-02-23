<script setup lang="ts">
const { isVisible, label, targetRect } = useTooltipStore()

const tooltip = useTemplateRef('tooltip')
const { width: tooltipWidth } = useElementBounding(tooltip)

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
                v-if="isVisible"
                ref="tooltip"
                class="pointer-events-none absolute z-50 m-1 rounded border border-gray-300 bg-gray-100 px-2 py-1 text-sm text-gray-900 shadow"
                :style="{
                    left: `${position.left}px`,
                    top: `${position.top}px`,
                }"
            >
                {{ label }}
            </div>
        </Transition>
    </Teleport>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
    @apply transform transition-[opacity,scale] duration-100;
}
.fade-enter-from,
.fade-leave-to {
    @apply scale-90 opacity-0;
}
.fade-enter-to,
.fade-leave-from {
    @apply scale-100 opacity-100;
}
</style>
