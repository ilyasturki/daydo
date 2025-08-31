<script lang="ts" setup>
import { NuxtIcon } from '#components'
import { logger } from '~~/shared/utils/logger'

interface IconProps {
    name: string
    size?: string
    animateOnHover?: boolean
}

const props = withDefaults(defineProps<IconProps>(), {
    size: '1.3em',
})

function animate(event: MouseEvent | FocusEvent) {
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

function onIconHover(event: MouseEvent | FocusEvent) {
    if (props.animateOnHover) {
        animate(event)
    }
}

defineExpose({ animate })
</script>

<template>
    <NuxtIcon
        :name="props.name"
        :size="props.size"
        mode="svg"
        @mouseenter="(e: MouseEvent) => onIconHover(e)"
        @focusin="(e: FocusEvent) => onIconHover(e)"
    />
</template>
