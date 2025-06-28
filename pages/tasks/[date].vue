<script lang="ts" setup>
import { Temporal } from 'temporal-polyfill'

definePageMeta({
    middleware: 'only-authenticated',
})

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
watch(currentDate, () => {
    window.history.replaceState(
        null,
        '',
        `/tasks/${currentDate.value.toString()}`,
    )
})

// Reactive title
useHead({ title: () => `Tasks ${currentDate.value.toString()}` })

function goToDay(date: Temporal.PlainDate) {
    currentDate.value = date
}

const { tasks, addTask, removeTask, updateTask } = useTasks()
</script>

<template>
    <UiTooltip content="Preferences">
        <UiButton
            outer-class="fixed left-2 bottom-2 z-10 drop-shadow-lg"
            href="/user"
            size="sm"
            icon="account"
            :is-squared="true"
        />
    </UiTooltip>

    <DayTaskView
        :tasks="tasks"
        :date="currentDate"
        @to-day="goToDay"
        @add-task="addTask"
        @remove-task="removeTask"
        @update-task="updateTask"
    />
</template>
