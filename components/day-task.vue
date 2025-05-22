<script lang="ts" setup>
// Manual import for ide type inference
import { Temporal, type TaskUpdateClient } from '#imports'
import { generateKeyBetween } from 'fractional-indexing'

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
    snoozeTask: [id: string, date: Temporal.PlainDate]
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

function jumpToDayOffset(dayOffset: number) {
    const newDate = props.date.add({ days: dayOffset })
    emit('toDay', newDate)
}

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

    emit('addTask', task)
}

function onRemove(id: string) {
    emit('removeTask', id)
}
function onUpdate(id: string, task: TaskUpdateClient) {
    emit('updateTask', id, task)
}
function onSnooze(id: string, date: Temporal.PlainDate) {
    emit('snoozeTask', id, date)
}
</script>

<template>
    <div
        ref="target"
        :class="cn('flex flex-col gap-5', props.class)"
    >
        <TaskListHeader
            :date="props.date"
            @to-current-day="jumpToDayOffset(0)"
            @to-previous-day="jumpToDayOffset(-1)"
            @to-next-day="jumpToDayOffset(1)"
        />

        <UiButton
            icon="plus"
            size="sm"
            class="flex-grow"
            @click="addNewPendingTask"
        >
            Add Task
        </UiButton>

        <TaskListContainer
            :pending-tasks="pendingTasksSorted"
            :completed-tasks="completedTasksSorted"
            :date="props.date"
            @update="onUpdate"
            @snooze="onSnooze"
            @remove="onRemove"
        />
    </div>
</template>
