<script lang="ts" setup>
import type { Temporal } from 'temporal-polyfill'
import { generateKeyBetween } from 'fractional-indexing'
import { isEmpty } from 'lodash'

import { injectTasksRootContext } from './day-task-view.vue'

const props = defineProps<{
    pendingTasks: TaskSelect[]
    completedTasks: TaskSelect[]
    date: Temporal.PlainDate
}>()
const { bgClass } = injectTasksRootContext()

const emit = defineEmits<{
    remove: [id: string]
    update: [id: string, task: TaskUpdateClient]
    changeDate: [id: string, date: Temporal.PlainDate]
    openChangeDateDialog: [id: string, currentDate: string]
}>()

const sections = computed(() => {
    const out: { label?: string; tasks: TaskSelect[] }[] = []
    if (props.pendingTasks.length > 0) {
        out.push({ tasks: props.pendingTasks })
    }
    if (props.completedTasks.length > 0) {
        out.push({ label: 'COMPLETED', tasks: props.completedTasks })
    }
    return out
})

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

function onRemove(id: string) {
    emit('remove', id)
}
function onUpdate(id: string, task: TaskUpdate) {
    const { status, ...restTask } = task
    if (status !== undefined) {
        onTaskChangeStatus(id, status)
    }

    if (isEmpty(restTask)) {
        return
    }
    emit('update', id, restTask)
}
function onChangeDate(id: string, date: Temporal.PlainDate) {
    emit('changeDate', id, date)
}
function onOpenChangeDateDialog(id: string, currentDate: string) {
    emit('openChangeDateDialog', id, currentDate)
}
</script>

<template>
    <template
        v-for="(section, idx) in sections"
        :key="idx"
    >
        <UiSeparator
            v-if="section.label"
            :label="section.label"
            class="my-4"
            :label-class="bgClass"
        />

        <TaskList
            :tasks="section.tasks"
            :intent="section.label ? 'completed' : 'pending'"
            @update="onUpdate"
            @change-date="onChangeDate"
            @remove="onRemove"
            @open-change-date-dialog="onOpenChangeDateDialog"
        />
    </template>

    <EmptyTaskList v-if="sections.length === 0" />
</template>
