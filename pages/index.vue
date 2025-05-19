<script lang="ts" setup>
definePageMeta({
    middleware: 'only-authenticated',
})

useHead({ title: 'Tasks' })

import { Temporal } from '#imports'

const currentDate = ref(Temporal.Now.plainDateISO())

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
</script>

<template>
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
