<script lang="ts" setup>
import { Temporal } from 'temporal-polyfill'

const { language } = useNavigatorLanguage()
const currentDate = ref(Temporal.Now.plainDateISO())
const fullFormatedDate = computed(() => {
    return currentDate.value.toLocaleString(language.value || 'en-US', {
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
const taskListFiltered = useArrayFilter(taskList, (task) => {
    const taskDate = Temporal.PlainDate.from(task.date)
    return taskDate.equals(currentDate.value)
})
</script>

<template>
    <main class="flex flex-col items-center gap-4">
        <UiButton
            v-tooltip="fullFormatedDate"
            label="Today"
            variant="secondary"
            @click="resetDate"
        />
        <TaskList
            :date="currentDate"
            :task-list="taskListFiltered"
            @previous-date="previous"
            @next-date="next"
        />
    </main>
</template>
