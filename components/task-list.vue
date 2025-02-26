<script lang="ts" setup>
import { Temporal } from 'temporal-polyfill'
import type { SelectTask } from '@/server/db/types'

const props = defineProps<{
    taskList: SelectTask[]
    date: Temporal.PlainDate
}>()
const emit = defineEmits<{
    previousDate: []
    nextDate: []
}>()

// Keep taskList reactivity
const { taskList } = toRefs(props)
const {
    itemsSorted: taskListSorted,
    addItem,
    deleteItem,
    reorderItems,
} = useTaskListOrder(taskList)

const formatedDate = computed(() => {
    return props.date.toLocaleString(navigator?.language || 'en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    })
})

function addEmptyTask() {
    const task = {
        id: crypto.randomUUID(),
        index: 0,
        title: '',
        description: '',
        date: props.date.toString(),
    }
    addItem(task)
}

function moveDown(id: string) {
    const task = taskListSorted.value.find((task) => task.id === id)
    if (!task) {
        console.error('Task not found', id)
        return
    }

    const newIndex = task.index + 1
    if (newIndex >= taskListSorted.value.length) {
        return
    }

    reorderItems(id, newIndex)
}

function moveUp(id: string) {
    const task = taskListSorted.value.find((task) => task.id === id)
    if (!task) {
        console.error('Task not found', id)
        return
    }

    const newIndex = task.index - 1
    if (newIndex < 0) {
        return
    }

    reorderItems(id, newIndex)
}
</script>

<template>
    <div
        class="flex flex-col gap-3 rounded border-1 border-gray-300 p-3 sm:w-md lg:w-lg xl:w-xl dark:border-gray-700"
    >
        <header class="flex items-center justify-center gap-4">
            <UiButton
                icon="tabler:caret-left-filled"
                variant="secondary"
                v-tooltip="`Previous day`"
                @click="emit('previousDate')"
            />
            <UiText
                as="h2"
                variant="subheading"
                class="w-48 text-center"
                >{{ formatedDate }}
            </UiText>
            <UiButton
                icon="tabler:caret-right-filled"
                variant="secondary"
                v-tooltip="`Next day`"
                @click="emit('nextDate')"
            />
        </header>
        <ul>
            <UiButton
                label="Add Task"
                variant="secondary"
                @click="addEmptyTask"
            />
            <Task
                v-for="task in taskListSorted"
                :key="task.id"
                :task="task"
                @delete="deleteItem"
                @moveDown="moveDown"
                @moveUp="moveUp"
            />
        </ul>
    </div>
</template>
