<script lang="ts" setup>
import { Temporal } from 'temporal-polyfill'
import type { InsertTask, SelectTask } from '@/server/db/types'

const props = defineProps<{
    taskList: SelectTask[]
    date: Temporal.PlainDate
}>()
const emit = defineEmits<{
    previousDate: []
    nextDate: []
}>()

const formatedDate = computed(() => {
    return props.date.toLocaleString(navigator?.language || 'en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    })
})

const { addTask } = useTasksStore()

const addedTask = ref<InsertTask | undefined>(undefined)

function isTaskEmpty(task: SelectTask) {
    return task.title === '' && task.description === ''
}

const addEmptyTask = () => {
    // If first task is empty, do nothing
    if (props.taskList.length > 0 && isTaskEmpty(props.taskList[0])) {
        return
    }

    const task = {
        id: crypto.randomUUID(),
        index: 0,
        title: '',
        description: '',
        date: props.date.toString(),
    }
    addTask(task)
}
</script>

<template>
    <div
        class="flex flex-col gap-3 rounded border-1 border-gray-700 bg-gray-900 p-3 sm:w-md lg:w-lg xl:w-xl"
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
                v-for="task in props.taskList"
                :key="task.id"
                :task="task"
            />
        </ul>
    </div>
</template>
