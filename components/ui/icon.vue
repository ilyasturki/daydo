<script lang="ts" setup>
interface IconProps {
    name: string
    size?: string
}

const props = withDefaults(defineProps<IconProps>(), {
    size: '1.2em',
})

function restartAnimation(event: MouseEvent) {
    const target = event.target as HTMLElement | null
    if (!target) {
        logger.error('restartAnimation: target not found')
        return
    }

    const animateEl = target.querySelector('animate')
    // animate if there is an animation inside the svg
    animateEl?.beginElement()
}
</script>

<template>
    <NuxtIcon
        :name="props.name"
        :size="props.size"
        mode="svg"
        @mouseenter="restartAnimation"
    />
</template>
