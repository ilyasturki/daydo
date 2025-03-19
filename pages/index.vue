<script lang="ts" setup>
definePageMeta({
    middleware: 'only-authenticated',
})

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
// Can't use useArrayFilter because taskList is readonly
const taskListFiltered = computed(() => {
    return taskList.value.filter((task) => {
        const taskDate = Temporal.PlainDate.from(task.date)
        return taskDate.equals(currentDate.value)
    })
})
</script>

<template>
    <main class="flex flex-col items-center gap-4">
        <UiTooltip :content="fullFormatedDate">
            <UiButton
                label="Today"
                @click="resetDate"
            />
        </UiTooltip>
        <TaskList
            :date="currentDate"
            :task-list="taskListFiltered"
            @previous-date="previous"
            @next-date="next"
        />
    </main>
    <UiButton
        label="User"
        link="/user"
    />
</template>
