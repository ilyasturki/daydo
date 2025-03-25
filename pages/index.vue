<script lang="ts" setup>
definePageMeta({
    middleware: 'only-authenticated',
})

import { Temporal } from '#imports'
import { breakpointsTailwind } from '@vueuse/core'

const breakpoints = useBreakpoints(breakpointsTailwind)

const currentDate = ref(Temporal.Now.plainDateISO())
const dateList = computed(() => {
    const offset = breakpoints.smaller('sm').value ? 2 : 4
    return Array.from({ length: offset * 2 + 1 }, (_, index) => {
        const dayOffset = index - offset
        return currentDate.value.add({ days: dayOffset })
    })
})

function goToDay(date: Temporal.PlainDate) {
    currentDate.value = date
}

const { taskList } = useTasksStore()

// const previewClasses = tw`m-10`
</script>

<template>
    <UiButton
        class="fixed right-2 bottom-2 z-10 drop-shadow-lg"
        link="/user"
        size="sm"
        icon="base-icon:account"
    />

    <main>
        <ul
            v-auto-animate="{ duration: 150, easing: 'ease-out' }"
            class="grid h-screen grid-flow-col grid-cols-3 gap-5 overflow-hidden"
            style="transform: translateX(-calc((250px + 16px) * 2))"
        >
            <DayTask
                v-for="date in dateList"
                :key="date.toString()"
                :date="date"
                :task-list="taskList"
                :is-current-day="date.equals(currentDate)"
                @to-day="goToDay"
            />
        </ul>
    </main>
</template>
