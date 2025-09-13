<script setup lang="ts">
import { Temporal } from 'temporal-polyfill'

import type { TaskSelect, TaskUpdate } from '~~/shared/types/database/task'
import type { DateStatus } from '~/components/task-list-header.vue'
import OverdueTasks from '~/components/overdue-tasks.vue'
import Button from '~/components/ui/button/button.vue'
import Drawer from '~/components/ui/drawer/drawer.vue'

const isOpen = defineModel<boolean>('open')
const props = defineProps<{
    overdueTasks: TaskSelect[]
    dateStatusMap: Map<string, DateStatus>
    removeTrigger: boolean
}>()
const emit = defineEmits<{
    remove: [id: string]
    update: [id: string, task: TaskUpdate]
    dismissAll: []
    close: []
}>()

const groupedTasks = computed(() => {
    const dates = props.overdueTasks.map((task) => {
        return task.date
    })
    const uniqueDates = [...new Set(dates)]

    const map = new Map<Temporal.PlainDate, TaskSelect[]>()
    for (const date of uniqueDates) {
        map.set(
            Temporal.PlainDate.from(date),
            props.overdueTasks.filter((task) => task.date === date),
        )
    }
    return map
})

const totalTasks = computed(() => props.overdueTasks.length)
const totalDueDates = computed(() => groupedTasks.value.size)

whenever(
    () => totalTasks.value <= 0,
    () => {
        isOpen.value = false
    },
)
</script>

<template>
    <Drawer
        v-model:open="isOpen"
        title="Overdue tasks list"
        description="Tasks that are past their due date"
        :is-title-hidden="true"
        :is-description-hidden="true"
        :remove-trigger="props.removeTrigger"
        body-class="p-0"
        @close="emit('close')"
    >
        <template #trigger>
            <Button
                icon="alert"
                icon-position="end"
                intent="destructive"
                class="w-full"
            >
                {{ totalTasks }} overdue tasks from
                {{ totalDueDates === 1 ? 'one' : totalDueDates }} previous
                {{ totalDueDates === 1 ? 'day' : 'days' }}
            </Button>
        </template>

        <OverdueTasks
            :grouped-tasks="groupedTasks"
            :date-status-map="dateStatusMap"
            class="max-h-[70vh] overflow-y-scroll pb-4"
            @remove="emit('remove', $event)"
            @update="(...args) => emit('update', ...args)"
            @dismiss-all="(emit('dismissAll'), (isOpen = false))"
        />
    </Drawer>
</template>
