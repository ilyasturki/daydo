<script lang="ts" setup>
import type { Temporal } from 'temporal-polyfill'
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
    changeDate: [id: string, date: Temporal.PlainDate]
    openChangeDateDialog: [id: string, currentDate: string]
}>()

function moveUp(id: string) {
    const list = props.tasks

    const pos = list.findIndex((t) => t.id === id)
    if (pos === -1) {
        logger.error('Task not found', id)
        return
    }

    const above = list.at(pos - 1)?.sortKey ?? undefined
    const aboveEven = list.at(pos - 2)?.sortKey ?? undefined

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

    const below = list.at(pos + 1)?.sortKey ?? undefined
    const belowEven = list.at(pos + 2)?.sortKey ?? undefined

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

function onChangeDate(id: string, date: Temporal.PlainDate) {
    emit('changeDate', id, date)
}
</script>

<template>
    <ul
        v-auto-animate="{ duration: 100, easing: 'ease-out' }"
        class="flex flex-col gap-5"
    >
        <!-- TODO Task should be a primitive so I can put as="li" -->
        <Task
            v-for="task in props.tasks"
            :key="task.id"
            :task="task"
            :is-first="
                firstTask === undefined ? true : task.id === firstTask.id
            "
            :is-last="lastTask === undefined ? true : task.id === lastTask.id"
            :intent="props.intent"
            @update="(t) => emit('update', task.id, t)"
            @change-date="(d) => onChangeDate(task.id, d)"
            @move-down="() => moveDown(task.id)"
            @move-up="() => moveUp(task.id)"
            @remove="() => emit('remove', task.id)"
            @open-change-date-dialog="
                () => emit('openChangeDateDialog', task.id, task.date)
            "
        />
    </ul>
</template>
