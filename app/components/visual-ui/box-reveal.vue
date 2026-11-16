<script lang="ts" setup>
import type { ClassValue } from 'tailwind-variants/lite'
import type { HTMLAttributes } from 'vue'
import { Motion } from 'motion-v'

interface BoxRevealProps {
    duration?: number
    delay?: number
    class?: ClassValue
}

const props = withDefaults(defineProps<BoxRevealProps>(), {
    duration: 0.5,
    delay: 0.25,
})

defineSlots<{ default: () => void }>()

// Motion variants
const initialMainVariants = { opacity: 0, y: 25 }
const visibleMainVariants = {
    opacity: 1,
    y: 0,
}

const initialSlideVariants = { left: '0%' }
const visibleSlideVariants = {
    left: '100%',
}
</script>

<template>
    <div :class="cn('relative', props.class)">
        <Motion
            :initial="initialMainVariants"
            :while-in-view="visibleMainVariants"
            :transition="{
                duration: props.duration,
                delay: props.delay * 2,
            }"
        >
            <slot />
        </Motion>
        <Motion
            class="box-background absolute inset-0 z-20"
            :initial="initialSlideVariants"
            :while-in-view="visibleSlideVariants"
            :transition="{
                duration: props.duration,
                ease: 'easeIn',
                delay: props.delay,
            }"
        />
    </div>
</template>

<style scoped>
.box-background {
    background: var(--box-reveal-color, var(--foreground));
}
</style>
