<script lang="ts" setup>
import { Temporal } from 'temporal-polyfill'

import DayTask from '~/components/day-task.vue'
import ButtonAnchor from '~/components/ui/anchor/button-anchor.vue'
import Tooltip from '~/components/ui/tooltip.vue'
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

const { tasks, addTask, removeTask, updateTask, undo, redo, canUndo, canRedo } =
    useTasks()

const dayTaskComponent = useTemplateRef('day-task')

function handleUndo() {
    const result = undo()
    if (result === undefined) {
        return
    }
    const { task, focusField } = result
    if (task !== undefined) {
        const taskDate = Temporal.PlainDate.from(task.date)
        if (!taskDate.equals(currentDate.value)) {
            currentDate.value = taskDate
        }

        if (focusField) {
            nextTick(() => {
                dayTaskComponent.value?.focusTask(task.id, focusField)
            })
        }
    }
}

function handleRedo() {
    const result = redo()
    if (result === undefined) {
        return
    }
    const { task, focusField } = result
    if (task !== undefined) {
        const taskDate = Temporal.PlainDate.from(task.date)
        if (!taskDate.equals(currentDate.value)) {
            currentDate.value = taskDate
        }

        if (focusField) {
            nextTick(() => {
                dayTaskComponent.value?.focusTask(task.id, focusField)
            })
        }
    }
}
</script>

<template>
    <Tooltip content="Preferences">
        <ButtonAnchor
            class="fixed bottom-2 left-2 z-5 drop-shadow-lg"
            href="/preferences"
            size="sm"
            icon="account"
            :is-squared="true"
            aria-label="User preferences"
        />
    </Tooltip>

    <DayTask
        ref="day-task"
        v-model:date="currentDate"
        :tasks="tasks"
        :can-undo="canUndo"
        :can-redo="canRedo"
        daytask-class="w-full p-3 sm:w-lg sm:p-5"
        @add-task="addTask"
        @remove-task="removeTask"
        @update-task="updateTask"
        @undo="handleUndo"
        @redo="handleRedo"
    />
</template>
