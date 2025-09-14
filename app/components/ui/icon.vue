<script lang="ts" setup>
import { NuxtIcon } from '#components'

// import { logger } from '~~/shared/utils/logger'

interface IconProps {
    name: string
    size?: string
}

const props = withDefaults(defineProps<IconProps>(), {
    size: '1.3em',
})

function animate(_event: MouseEvent | FocusEvent) {
    // const target = event.target as HTMLElement | null
    // if (!target) {
    //     logger.warn('animate: target not found')
    //     return
    // }
    // // Find the SVG element within the NuxtIcon component
    // const svgElement = target.querySelector('svg')
    // if (!svgElement) {
    //     logger.warn('animate: SVG element not found')
    //     return
    // }
    // // restart animation
    // svgElement.pauseAnimations()
    // svgElement.setCurrentTime(0)
    // svgElement.unpauseAnimations()
}

defineExpose({ animate })
</script>

<template>
    <NuxtIcon
        :name="props.name"
        :size="props.size"
        mode="svg"
    />
</template>
