<script lang="ts" setup>
import { Temporal } from 'temporal-polyfill'

async function signOut() {
    await $fetch('/api/auth/sign-out', { method: 'POST' })
    navigateTo('/auth')
}

const currentDate = ref(Temporal.Now.plainDateISO())
const fullFormatedDate = computed(() => {
    return currentDate.value.toLocaleString(navigator?.language || 'en-US', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    })
})
function previous() {
    currentDate.value = currentDate.value.subtract({ days: 1 })
}
function next() {
    currentDate.value = currentDate.value.add({ days: 1 })
}
function resetDate() {
    currentDate.value = Temporal.Now.plainDateISO()
}

const { taskList } = useTasksStore()
const taskListFiltered = computed(() => {
    return taskList.value.filter((task) => {
        const taskDate = Temporal.PlainDate.from(task.date)
        return taskDate.equals(currentDate.value)
    })
})
</script>

<template>
    <main class="flex flex-col items-center gap-4">
        <UiButton
            label="Today"
            variant="secondary"
            v-tooltip="fullFormatedDate"
            @click="resetDate"
        />
        <TaskList
            :date="currentDate"
            :taskList="taskListFiltered"
            @previousDate="previous"
            @nextDate="next"
        />
    </main>
</template>
