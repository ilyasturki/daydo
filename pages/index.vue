<script lang="ts" setup>
definePageMeta({
    middleware: 'only-authenticated',
})

const currentDate = ref(Temporal.Now.plainDateISO())
function goToPreviousDay() {
    currentDate.value = currentDate.value.subtract({ days: 1 })
}
function goToNextDay() {
    currentDate.value = currentDate.value.add({ days: 1 })
}
function goToCurrentDay() {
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
    <UiButton
        class="fixed right-2 bottom-2 z-10 drop-shadow-lg"
        link="/user"
        size="sm"
        icon="base-icon:account"
    />

    <main class="flex items-center justify-center">
        <TaskListContainer
            class="m-5 w-full xs:w-sm"
            :date="currentDate"
            :task-list="taskListFiltered"
            @to-current-day="goToCurrentDay"
            @to-previous-day="goToPreviousDay"
            @to-next-day="goToNextDay"
        />
    </main>
</template>
