<script lang="ts" setup>
definePageMeta({
    middleware: 'only-authenticated',
})

import { Temporal } from '#imports'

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
function goToDay(date: Temporal.PlainDate) {
    currentDate.value = date
}

const { taskList } = useTasksStore()
</script>

<template>
    <UiButton
        class="fixed right-2 bottom-2 z-10 drop-shadow-lg"
        link="/user"
        size="sm"
        icon="base-icon:account"
    />

    <main class="m-5 flex justify-center">
        <DayTasksPreview
            :date="currentDate.subtract({ days: 2 })"
            :task-list="taskList"
            class="mt-20 scale-60"
            @to-day="goToDay"
        />
        <DayTasksPreview
            :date="currentDate.subtract({ days: 1 })"
            :task-list="taskList"
            class="scale-80"
            @to-day="goToDay"
        />
        <TaskListContainer
            :date="currentDate"
            :task-list="taskList"
            @to-current-day="goToCurrentDay"
            @to-previous-day="goToPreviousDay"
            @to-next-day="goToNextDay"
        />
        <DayTasksPreview
            :date="currentDate.add({ days: 1 })"
            :task-list="taskList"
            class="scale-80"
            @to-day="goToDay"
        />
        <!-- <DayTasksPreview
            :date="currentDate.add({ days: 2 })"
            :task-list="taskList"
            class="mt-20 scale-60"
            @to-day="goToDay"
        /> -->
    </main>
</template>
