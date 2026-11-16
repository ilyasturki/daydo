<script lang="ts" setup>
import { SlideDirection } from '~/types/slide-direction'

const props = defineProps<{ direction: SlideDirection }>()
defineSlots<{ default: () => void }>()

const enterClass = computed(() => {
    const transitionClass =
        'motion-opacity-in-0 motion-ease-spring-smooth motion-duration-400'

    if (props.direction === SlideDirection.left) {
        return `${transitionClass} -motion-translate-x-in-100`
    } else if (props.direction === SlideDirection.right) {
        return `${transitionClass} motion-translate-x-in-100`
    }

    return transitionClass
})
const leaveClass = computed(() => {
    const transitionClass =
        'motion-opacity-out-0 motion-ease-spring-smooth motion-duration-400'

    if (props.direction === SlideDirection.left) {
        return `${transitionClass} motion-translate-x-out-100`
    } else if (props.direction === SlideDirection.right) {
        return `${transitionClass} -motion-translate-x-out-100`
    }

    return transitionClass
})
</script>

<template>
    <Transition
        name="slide"
        :enter-active-class="enterClass"
        :leave-active-class="leaveClass"
    >
        <slot />
    </Transition>
</template>
