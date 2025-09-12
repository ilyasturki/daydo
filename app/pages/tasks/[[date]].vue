<script lang="ts" setup>
import { Temporal } from 'temporal-polyfill'

import DayTaskView from '~/components/day-task-view.vue'
import ButtonAnchor from '~/components/ui/anchor/button-anchor.vue'
import Tooltip from '~/components/ui/tooltip.vue'
import { useOverdueTasks } from '~/composables/data/use-overdue-tasks'
import { useTasks } from '~/composables/data/use-tasks'

definePageMeta({
    middleware: 'only-authenticated',
})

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
            `/tasks/${currentDate.value.toString()}`,
        )
    },
    {
        immediate: true,
    },
)

// Reactive title
useHead({ title: () => `Tasks ${currentDate.value.toString()}` })

const { tasks, addTask, removeTask, updateTask } = useTasks()
const { overdueTasks, dismissOverdueTask } = useOverdueTasks(tasks)
</script>

<template>
    <Tooltip content="Preferences">
        <ButtonAnchor
            class="fixed bottom-2 left-2 z-10 drop-shadow-lg"
            href="/user"
            size="sm"
            icon="account"
            :is-squared="true"
            aria-label="User preferences"
        />
    </Tooltip>

    <DayTaskView
        v-model:date="currentDate"
        :tasks="tasks"
        :overdue-tasks="overdueTasks"
        class="min-h-screen overflow-x-hidden"
        daytask-class="w-full p-3 sm:w-lg sm:p-5"
        @add-task="(e) => addTask(e)"
        @remove-task="(e) => removeTask(e)"
        @update-task="(...args) => updateTask(...args)"
        @dismiss-overdue-task="(e) => dismissOverdueTask(e)"
    />
</template>
