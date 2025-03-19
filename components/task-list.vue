<script lang="ts" setup>
// Manual import for ide type inference
import { Temporal } from '#imports'

const props = defineProps<{
    taskList: TaskSelect[]
    date: Temporal.PlainDate
}>()
const emit = defineEmits<{
    toCurrentDay: []
    toPreviousDay: []
    toNextDay: []
}>()

// Keep taskList reactivity
const { taskList } = toRefs(props)
const {
    itemsSorted: taskListSorted,
    addItem,
    deleteItem,
    reorderItems,
} = useTaskListOrder(taskList)

const { language } = useNavigatorLanguage()
const formatedDate = computed(() => {
    return props.date.toLocaleString(language.value || 'en-US', {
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
        date: props.date.toString(),
    }
    addItem(task)
}

function moveDown(id: string) {
    const task = taskListSorted.value.find((task) => task.id === id)
    if (!task) {
        logger.error('Task not found', id)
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
        logger.error('Task not found', id)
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
        class="flex flex-col gap-5 rounded border-1 border-gray-300 p-3 sm:w-md lg:w-lg xl:w-xl dark:border-gray-700"
    >
        <TaskListHeader
            :formated-date="formatedDate"
            @to-current-day="emit('toCurrentDay')"
            @to-previous-day="emit('toPreviousDay')"
            @to-next-day="emit('toNextDay')"
        />

        <UiButton
            label="Add Task"
            icon="base-icon:plus"
            size="sm"
            @click="addEmptyTask"
        />

        <ul
            v-auto-animate
            class="flex flex-col gap-5"
        >
            <Task
                v-for="task in taskListSorted"
                :key="task.id"
                :task="task"
                :is-first="task.index === 0"
                :is-last="task.index === taskListSorted.length - 1"
                @delete="deleteItem"
                @move-down="moveDown"
                @move-up="moveUp"
            />
        </ul>
    </div>
</template>
