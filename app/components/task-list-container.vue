<script lang="ts" setup>
import { generateKeyBetween } from 'fractional-indexing'

import type {
    TaskSelect,
    TaskStatus,
    TaskUpdate,
} from '~~/shared/types/database/task'
import TaskList from '~/components/task-list.vue'
import Separator from '~/components/ui/separator/separator.vue'
import { injectTasksRootContext } from './day-task.vue'

const props = defineProps<{
    pendingTasks: TaskSelect[]
    completedTasks: TaskSelect[]
}>()
const emit = defineEmits<{
    remove: [id: string]
    update: [id: string, task: TaskUpdate]
    openChangeDateDialog: [id: string, currentDate: string]
}>()

const { bgClass } = injectTasksRootContext()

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
function focusFirstTask() {
    pendingTasksEl.value?.focusFirstTask()
}
defineExpose({
    focusFirstTask,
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

    <Separator
        v-if="props.completedTasks.length > 0"
        :label="`${props.completedTasks.length} COMPLETED`"
        class="my-4"
        :label-class="bgClass"
    />

    <TaskList
        :tasks="props.completedTasks"
        intent="completed"
        @update="onUpdate"
        @remove="emit('remove', $event)"
        @open-change-date-dialog="
            (...arg) => emit('openChangeDateDialog', ...arg)
        "
    />
</template>
