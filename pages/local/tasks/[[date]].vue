<script lang="ts" setup>
import { Temporal } from 'temporal-polyfill'

function safeParseDate(str: string) {
    try {
        return Temporal.PlainDate.from(str)
    } catch {
        return undefined
    }
}

const route = useRoute()
const parsedDate = safeParseDate(route.params.date as string)
const currentDate = ref(parsedDate ?? Temporal.Now.plainDateISO())

// Update the current date in the URL when it changes
watch(
    currentDate,
    () => {
        window.history.replaceState(
            window.history.state,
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

const { tasks, addTask, removeTask, updateTask } = useTasksLocal()
</script>

<template>
    <DayTaskView
        v-model:date="currentDate"
        :tasks="tasks"
        class="min-h-screen overflow-x-hidden"
        daytask-class="w-full p-3 sm:w-lg sm:p-5"
        @add-task="addTask"
        @remove-task="removeTask"
        @update-task="updateTask"
    />
</template>
