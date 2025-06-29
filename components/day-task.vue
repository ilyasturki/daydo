<script lang="ts" setup>
import { generateKeyBetween } from 'fractional-indexing'
import type { Temporal } from 'temporal-polyfill'

type DayTaskProps = {
    tasks: TaskSelect[] | readonly TaskSelect[]
    date: Temporal.PlainDate
    class?: HTMLAttributes['class']
}

const props = defineProps<DayTaskProps>()
const emit = defineEmits<{
    toDay: [date: Temporal.PlainDate]
    addTask: [task: TaskInsertClient]
    removeTask: [id: string]
    updateTask: [id: string, task: TaskUpdateClient]
    changeTaskDate: [id: string, date: Temporal.PlainDate]
    openChangeDateDialog: [id: string, currentDate: string]
}>()

const sortedTasks = computed(() =>
    props.tasks.toSorted((a, b) => fractionalIndexSort(a.sortKey, b.sortKey)),
)

const pendingTasksSorted = computed(() =>
    sortedTasks.value.filter((task) => task.status === 'pending'),
)
const completedTasksSorted = computed(() =>
    sortedTasks.value.filter((task) => task.status === 'completed'),
)

const isFirstTaskEmpty = computed(() => {
    const task = pendingTasksSorted.value[0]
    if (task === undefined) {
        return false
    }

    return (
        (task.title === '' || task.title === undefined)
        && (task.description === '' || task.description === undefined)
    )
})

function addNewPendingTask() {
    const firstPendingTask = pendingTasksSorted.value.at(0)
    // The new task will be added before the first pending task
    const sortKeyBelow = firstPendingTask?.sortKey ?? undefined
    const sortKey = generateKeyBetween(undefined, sortKeyBelow)

    const newTask: TaskInsertClient = {
        id: crypto.randomUUID(),
        sortKey,
        date: props.date.toString(),
        status: 'pending',
    }

    let removedTaskId = undefined
    if (isFirstTaskEmpty.value) {
        removedTaskId = firstPendingTask?.id ?? undefined
    }

    emit('addTask', newTask)
    // To not have duplicate empty tasks
    if (removedTaskId !== undefined) {
        emit('removeTask', removedTaskId)
    }
}

function onRemove(id: string) {
    emit('removeTask', id)
}
function onUpdate(id: string, task: TaskUpdateClient) {
    emit('updateTask', id, task)
}
function onChangeDate(id: string, date: Temporal.PlainDate) {
    emit('changeTaskDate', id, date)
}
function onOpenChangeDateDialog(id: string, currentDate: string) {
    emit('openChangeDateDialog', id, currentDate)
}
</script>

<template>
    <div
        ref="target"
        :class="cn('flex flex-col gap-5', props.class)"
    >
        <TaskListHeader
            :date="props.date"
            intent="primary"
            @update:date="emit('toDay', $event)"
        />

        <UiButton
            icon="plus"
            intent="secondary"
            size="sm"
            @click="addNewPendingTask"
        >
            Add Task
        </UiButton>

        <TaskListContainer
            :pending-tasks="pendingTasksSorted"
            :completed-tasks="completedTasksSorted"
            :date="props.date"
            @update="onUpdate"
            @change-date="onChangeDate"
            @remove="onRemove"
            @open-change-date-dialog="onOpenChangeDateDialog"
        />
    </div>
</template>
