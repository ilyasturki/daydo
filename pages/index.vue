<script lang="ts" setup>
definePageMeta({
    middleware: 'only-authenticated',
})

import { Temporal } from '#imports'
// import { breakpointsTailwind } from '@vueuse/core'

const currentDate = ref(Temporal.Now.plainDateISO())

// const breakpoints = useBreakpoints(breakpointsTailwind)
// const dateList = computed(() => {
//     const offset = breakpoints.smaller('sm').value ? 2 : 4
//     return Array.from({ length: offset * 2 + 1 }, (_, index) => {
//         const dayOffset = index - offset
//         return currentDate.value.add({ days: dayOffset })
//     })
// })
enum Direction {
    left,
    right,
}
const transitionDirection = ref<Direction | undefined>(undefined)

const enterClass = computed((): string => {
    const classes = tw`motion-opacity-in-0 motion-ease-spring-smooth motion-duration-300`

    if (transitionDirection.value === Direction.left) {
        return classes + ' -motion-translate-x-in-100'
    } else if (transitionDirection.value === Direction.right) {
        return classes + ' motion-translate-x-in-100'
    }

    return classes.toString()
})
const leaveClass = computed((): string => {
    const classes = tw`motion-opacity-out-0 motion-ease-spring-smooth motion-duration-300`

    if (transitionDirection.value === Direction.left) {
        return classes + ' motion-translate-x-out-100'
    } else if (transitionDirection.value === Direction.right) {
        return classes + ' -motion-translate-x-out-100'
    }

    return classes.toString()
})

function goToDay(date: Temporal.PlainDate) {
    if (Temporal.PlainDate.compare(date, currentDate.value) < 0) {
        transitionDirection.value = Direction.left
    } else if (Temporal.PlainDate.compare(date, currentDate.value) > 0) {
        transitionDirection.value = Direction.right
    }

    currentDate.value = date
}

const { taskList } = useTasksStore()

// const transitionDirection
// const transitionName = 'slide-left'
</script>

<template>
    <!-- enter-active-class="transition-transform duration-300 ease-in-out"
    leave-active-class="transition-transform duration-300 ease-in-out"
    :enter-from-class="
    transitionName === 'slide-left' ? 'translate-x-full' : (
        '-translate-x-full'
        )
        "
        enter-to-class="translate-x-0"
        leave-from-class="translate-x-0"
        :leave-to-class="
        transitionName === 'slide-left' ? '-translate-x-full' : (
            'translate-x-full'
            )
            " -->
    <!-- enter-active-class="-motion-translate-x-in-100" -->

    <UiButton
        class="fixed right-2 bottom-2 z-10 drop-shadow-lg"
        href="/user"
        size="sm"
        icon="account"
        :is-squared="true"
    />

    <main class="relative flex h-screen w-full justify-center overflow-hidden">
        <Transition
            name="slide"
            :enter-active-class="enterClass"
            :leave-active-class="leaveClass"
        >
            <DayTask
                :key="currentDate.toString()"
                :date="currentDate"
                :task-list="taskList"
                :is-current-day="true"
                class="absolute w-full p-5 sm:w-lg"
                @to-day="goToDay"
            />
        </Transition>
    </main>
</template>
