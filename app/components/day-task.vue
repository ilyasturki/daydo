<script lang="ts" setup>
import type { Temporal } from 'temporal-polyfill'
import type { HTMLAttributes } from 'vue'
import { generateKeyBetween } from 'fractional-indexing'

import type {
    TaskInsertClient,
    TaskSelect,
    TaskUpdate,
} from '~~/shared/types/database/task'
import TaskListContainer from '~/components/task-list-container.vue'
import TaskListHeader from '~/components/task-list-header.vue'
import Button from '~/components/ui/button/button.vue'
import { fractionalIndexSort } from '~/utils/fractionnal-indexing'

interface DayTaskProps {
    tasks: TaskSelect[] | readonly TaskSelect[]
    date: Temporal.PlainDate
    class?: HTMLAttributes['class']
}

const props = defineProps<DayTaskProps>()
const emit = defineEmits<{
    toDay: [date: Temporal.PlainDate]
    addTask: [task: TaskInsertClient]
    removeTask: [id: string]
    updateTask: [id: string, task: TaskUpdate]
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
    const [task] = pendingTasksSorted.value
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

    let removedTaskId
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
function onUpdate(id: string, task: TaskUpdate) {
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
    <div :class="cn('flex flex-col gap-5', props.class)">
        <TaskListHeader
            :date="props.date"
            intent="primary"
            @update:date="(e) => emit('toDay', e)"
        />

        <Button
            icon="plus"
            intent="secondary"
            size="sm"
            @click="() => addNewPendingTask()"
        >
            Add Task
        </Button>

        <TaskListContainer
            :pending-tasks="pendingTasksSorted"
            :completed-tasks="completedTasksSorted"
            :date="props.date"
            @update="(...args) => onUpdate(...args)"
            @change-date="(...args) => onChangeDate(...args)"
            @remove="(id) => onRemove(id)"
            @open-change-date-dialog="
                (...args) => onOpenChangeDateDialog(...args)
            "
        />
    </div>
</template>
