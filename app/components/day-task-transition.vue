<script lang="ts" setup>
const transitionDirection = defineModel<SlideDirection>('direction')

const enterClass = computed((): string => {
    const classes = tw`motion-opacity-in-0 motion-ease-spring-smooth motion-duration-300`

    if (transitionDirection.value === SlideDirection.left) {
        return classes + ' -motion-translate-x-in-100'
    } else if (transitionDirection.value === SlideDirection.right) {
        return classes + ' motion-translate-x-in-100'
    }

    return classes.toString()
})
const leaveClass = computed((): string => {
    const classes = tw`motion-opacity-out-0 motion-ease-spring-smooth motion-duration-300`

    if (transitionDirection.value === SlideDirection.left) {
        return classes + ' motion-translate-x-out-100'
    } else if (transitionDirection.value === SlideDirection.right) {
        return classes + ' -motion-translate-x-out-100'
    }

    return classes.toString()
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
