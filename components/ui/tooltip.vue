<script setup lang="ts">
const { isVisible, label, targetRect } = useTooltipStore()

const tooltip = useTemplateRef('tooltip')
const marginPx = 4

let tooltipOffsetWidth = ref(0)
useResizeObserver(tooltip, () => {
    tooltipOffsetWidth.value = tooltip.value?.offsetWidth || 0
})

const position = computed(() => {
    if (!targetRect.value) {
        return {
            left: 0,
            top: 0,
        }
    }

    // Bottom center
    // log('targetRect.value ::', targetRect.value)
    // log('tooltipWidth.value ::', tooltipWidth.value)
    // log('offsetWidth ::', tooltip.value?.offsetWidth)
    let left =
        targetRect.value.left
        + targetRect.value.width / 2
        - tooltipOffsetWidth.value / 2
    const top = targetRect.value.bottom + marginPx
    // let left =
    //     targetRect.left.value
    //     + targetRect.width.value / 2
    //     - tooltipOffsetWidth.value / 2
    // const top = targetRect.bottom.value + marginPx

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
        <!-- <p>targetRect :: {{ targetRect }}</p> -->
        <!-- <p>position :: {{ position }}</p> -->
        <!-- <p>width :: {{ tooltipOffsetWidth }}</p> -->
        <Transition name="fade">
            <div
                v-if="isVisible"
                ref="tooltip"
                class="pointer-events-none absolute z-50 rounded bg-gray-800 px-2 py-1 text-xs text-gray-100 shadow dark:bg-gray-100 dark:text-gray-900"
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
