<script lang="ts" setup>
import { generateKeyBetween } from 'fractional-indexing'

import type { TaskSelect, TaskUpdate } from '~~/shared/types/database/task'
import type { TaskIntent } from './task.vue'
import { logger } from '~~/shared/utils/logger'
import Task from './task.vue'

const props = defineProps<{
    tasks: TaskSelect[]
    intent?: TaskIntent
}>()
const emit = defineEmits<{
    remove: [id: string]
    update: [id: string, task: TaskUpdate]
    openChangeDateDialog: [id: string, currentDate: string]
}>()

function moveUp(id: string) {
    const list = props.tasks

    const pos = list.findIndex((t) => t.id === id)
    if (pos === -1) {
        logger.error('Task not found', id)
        return
    }

    const above = list[pos - 1]?.sortKey
    const aboveEven = list[pos - 2]?.sortKey

    emit('update', id, {
        sortKey: generateKeyBetween(aboveEven, above),
    })
}

function moveDown(id: string) {
    const list = props.tasks

    const pos = list.findIndex((t) => t.id === id)
    if (pos === -1) {
        logger.error('Task not found', id)
        return
    }

    const below = list[pos + 1]?.sortKey ?? undefined
    const belowEven = list[pos + 2]?.sortKey ?? undefined

    emit('update', id, {
        sortKey: generateKeyBetween(below, belowEven),
    })
}

const firstTask = computed(() => {
    return props.tasks.at(0)
})
const lastTask = computed(() => {
    return props.tasks.at(-1)
})

const tasksEl = useTemplateRef('tasks')
function focusFirstTask() {
    tasksEl.value?.at(-1)?.focusTitle()
}

function focusTask(taskId: string, field?: 'title' | 'description') {
    const taskIndex = props.tasks.findIndex((task) => task.id === taskId)
    if (taskIndex === -1) {
        logger.warn('Task not found for focus', taskId)
        return
    }

    const taskComponent = tasksEl.value?.[taskIndex]
    if (!taskComponent) {
        logger.warn('Task component not found for focus', taskId)
        return
    }

    if (field) {
        taskComponent.focusField(field)
    } else {
        taskComponent.focusTitle()
    }
}

defineExpose({
    focusFirstTask,
    focusTask,
})
</script>

<template>
    <ul
        v-auto-animate="{ duration: 100, easing: 'ease-out' }"
        class="flex flex-col gap-5"
    >
        <Task
            v-for="task in props.tasks"
            ref="tasks"
            :key="task.id"
            as="li"
            :task="task"
            :is-first="
                firstTask === undefined ? true : task.id === firstTask.id
            "
            :is-last="lastTask === undefined ? true : task.id === lastTask.id"
            :intent="props.intent"
            @update="(t) => emit('update', task.id, t)"
            @move-down="moveDown(task.id)"
            @move-up="moveUp(task.id)"
            @remove="emit('remove', task.id)"
            @open-change-date-dialog="
                emit('openChangeDateDialog', task.id, task.date)
            "
        />
        <!-- <TestTask
            v-for="task in props.tasks"
            :key="task.id"
            :task="task"
        ></TestTask> -->
    </ul>
</template>
