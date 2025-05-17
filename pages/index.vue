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

function goToDay(date: Temporal.PlainDate) {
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
    />

    <!-- <main>
        <ul
            v-auto-animate="{ duration: 150, easing: 'ease-out' }"
            class="flex h-screen justify-center gap-5 overflow-hidden"
        > -->
    <!-- v-for="date in dateList" -->
    <main class="m-5 flex justify-center">
        <DayTask
            :key="currentDate.toString()"
            :date="currentDate"
            :task-list="taskList"
            :is-current-day="true"
            class="min-w-md"
            @to-day="goToDay"
        />
    </main>
    <!-- </ul>
    </main> -->
</template>
