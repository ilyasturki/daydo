<script lang="ts" setup>
interface IconProps {
    name: string
    size?: string
    animateOnHover?: boolean
}

const props = withDefaults(defineProps<IconProps>(), {
    size: '1.5em',
    animateOnHover: false,
})

function animate(event: MouseEvent) {
    const target = event.target as HTMLElement | null
    if (!target) {
        logger.warn('restartAnimation: target not found')
        return
    }

    // Find the SVG element within the NuxtIcon component
    const svgElement = target.querySelector('svg')
    if (!svgElement) {
        logger.warn('restartAnimation: SVG element not found')
        return
    }

    // restart animation
    svgElement.pauseAnimations()
    svgElement.setCurrentTime(0)
    svgElement.unpauseAnimations()
}

defineExpose({ animate })
</script>

<template>
    <NuxtIcon
        ref="icon"
        :name="props.name"
        :size="props.size"
        mode="svg"
        @mouseenter="props.animateOnHover ? animate($event) : undefined"
    />
</template>
