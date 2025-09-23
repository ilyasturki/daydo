<script lang="ts" setup>
import { generateKeyBetween } from 'fractional-indexing'

import type {
    TaskSelect,
    TaskStatus,
    TaskUpdate,
} from '~~/shared/types/database/task'
import TaskList from '~/components/task-list.vue'
import LabeledSeparator from '~/components/ui/separator/labeled-separator.vue'

const props = defineProps<{
    pendingTasks: TaskSelect[]
    completedTasks: TaskSelect[]
}>()
const emit = defineEmits<{
    remove: [id: string]
    update: [id: string, task: TaskUpdate]
    openChangeDateDialog: [id: string, currentDate: string]
}>()

function onTaskChangeStatus(id: string, status: TaskStatus) {
    const list =
        status === 'pending' ? props.pendingTasks : props.completedTasks

    const firstTask = list.at(0)
    // The new task will be added before the first pending task
    const sortKeyBelow = firstTask?.sortKey ?? undefined
    const sortKey = generateKeyBetween(undefined, sortKeyBelow)
    emit('update', id, {
        sortKey,
        status,
    })
}

function onUpdate(id: string, task: TaskUpdate) {
    const { status, ...restTask } = task
    if (status !== undefined) {
        onTaskChangeStatus(id, status)
    }

    const isEmpty = Object.keys(restTask).length === 0
    if (isEmpty) {
        return
    }
    emit('update', id, restTask)
}

const pendingTasksEl = useTemplateRef('pending-tasks')
const completedTasksEl = useTemplateRef('completed-tasks')

function focusFirstTask() {
    pendingTasksEl.value?.focusFirstTask()
}

function focusTask(taskId: string, field?: 'title' | 'description') {
    const isPendingTask = props.pendingTasks.some((task) => task.id === taskId)
    if (isPendingTask) {
        pendingTasksEl.value?.focusTask(taskId, field)
        return
    }

    const isCompletedTask = props.completedTasks.some(
        (task) => task.id === taskId,
    )
    if (isCompletedTask) {
        completedTasksEl.value?.focusTask(taskId, field)
        return
    }

    console.warn('Task not found in pending or completed lists', taskId)
}

defineExpose({
    focusFirstTask,
    focusTask,
})
</script>

<template>
    <TaskList
        ref="pending-tasks"
        :tasks="props.pendingTasks"
        intent="pending"
        @update="onUpdate"
        @remove="emit('remove', $event)"
        @open-change-date-dialog="
            (...arg) => emit('openChangeDateDialog', ...arg)
        "
    />

    <LabeledSeparator
        v-if="props.completedTasks.length > 0"
        class="my-1"
    >
        {{ props.completedTasks.length }} COMPLETED
    </LabeledSeparator>

    <TaskList
        ref="completed-tasks"
        :tasks="props.completedTasks"
        intent="completed"
        @update="onUpdate"
        @remove="emit('remove', $event)"
        @open-change-date-dialog="
            (...arg) => emit('openChangeDateDialog', ...arg)
        "
    />
</template>
