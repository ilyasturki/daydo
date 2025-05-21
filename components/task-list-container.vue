<script lang="ts" setup>
import { generateKeyBetween } from 'fractional-indexing'
// Manual import for ide type inference
import { Temporal } from '#imports'

const props = defineProps<{
    taskList: TaskSelect[] | readonly TaskSelect[]
    date: Temporal.PlainDate
    isPreview: boolean
}>()

defineExpose({
    addPendingTask: addNewPendingTask,
    onTaskChangeStatus,
})

const { addTask, deleteTask, updateTask } = useTasksStore()

// Can't use useArrayFilter because taskList is readonly
const taskListFiltered = computed(() => {
    return props.taskList.filter((task) => {
        const taskDate = Temporal.PlainDate.from(task.date)
        return taskDate.equals(props.date)
    })
})

const pendingTasksSorted = computed(() =>
    taskListFiltered.value
        .filter((task) => task.status === 'pending')
        .toSorted((a, b) => fractionalIndexSort(a.sortKey, b.sortKey)),
)
const completedTasksSorted = computed(() =>
    taskListFiltered.value
        .filter((task) => task.status === 'completed')
        .toSorted((a, b) => fractionalIndexSort(a.sortKey, b.sortKey)),
)

function addNewPendingTask() {
    const firstPendingTask = pendingTasksSorted.value.at(0)
    // The new task will be added before the first pending task
    const sortKeyBelow = firstPendingTask?.sortKey ?? undefined
    const sortKey = generateKeyBetween(undefined, sortKeyBelow)

    const task: TaskInsertClient = {
        id: crypto.randomUUID(),
        index: 0,
        sortKey,
        date: props.date.toString(),
        status: 'pending',
    }

    addTask(task)
}

function onTaskChangeStatus(id: string, status: TaskStatus) {
    const list =
        status === 'pending' ?
            pendingTasksSorted.value
        :   completedTasksSorted.value

    const firstTask = list.at(0)
    // The new task will be added before the first pending task
    const sortKeyBelow = firstTask?.sortKey ?? undefined
    const sortKey = generateKeyBetween(undefined, sortKeyBelow)
    updateTask(id, {
        sortKey,
        status,
    })
}

const isThereAnyTask = computed(() => taskListFiltered.value.length > 0)
</script>

<template>
    <EmptyTaskList v-if="!isThereAnyTask" />
    <TaskList
        :task-list="pendingTasksSorted"
        :is-preview="props.isPreview"
        @update-task="updateTask"
        @remove="deleteTask"
        @change-status="onTaskChangeStatus"
    />

    <UiSeparator
        v-if="completedTasksSorted.length > 0"
        label="COMPLETED"
    />

    <TaskList
        :task-list="completedTasksSorted"
        :is-preview="props.isPreview"
        @update-task="updateTask"
        @remove="deleteTask"
        @change-status="onTaskChangeStatus"
    />
</template>
