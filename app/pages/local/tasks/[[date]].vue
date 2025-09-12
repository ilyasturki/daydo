<script lang="ts" setup>
import { Temporal } from 'temporal-polyfill'

import DayTaskView from '~/components/day-task-view.vue'
import { useLocalTasks } from '~/composables/data/use-local-tasks'
import { useOverdueTasks } from '~/composables/data/use-overdue-tasks'

function safeParseDate(str: string) {
    try {
        return Temporal.PlainDate.from(str)
    } catch {
        return
    }
}

const route = useRoute()
const parsedDate = safeParseDate(route.params.date as string)
const currentDate = ref(parsedDate ?? Temporal.Now.plainDateISO())

// Update the current date in the URL when it changes
watch(
    currentDate,
    () => {
        globalThis.history.replaceState(
            globalThis.history.state,
            '',
            `/local/tasks/${currentDate.value.toString()}`,
        )
    },
    {
        immediate: true,
    },
)

// Reactive title
useHead({ title: () => `Tasks ${currentDate.value.toString()}` })

const { tasks, addTask, removeTask, updateTask } = useLocalTasks()
const { overdueTasks, dismissOverdueTask } = useOverdueTasks(tasks)
</script>

<template>
    <DayTaskView
        v-model:date="currentDate"
        :tasks="tasks"
        :overdue-tasks="overdueTasks"
        class="min-h-screen overflow-x-hidden"
        daytask-class="w-full p-3 sm:w-lg sm:p-5"
        @add-task="(...args) => addTask(...args)"
        @remove-task="(...args) => removeTask(...args)"
        @update-task="(...args) => updateTask(...args)"
        @dismiss-overdue-task="(e) => dismissOverdueTask(e)"
    />
</template>
