<script setup lang="ts">
import { Temporal } from 'temporal-polyfill'

import type { TaskSelect, TaskUpdate } from '~~/shared/types/database/task'
import OverdueTasks from '~/components/overdue-tasks.vue'
import Button from '~/components/ui/button/button.vue'
import Drawer from '~/components/ui/drawer/drawer.vue'

const props = defineProps<{
    overdueTasks: TaskSelect[]
}>()
const emit = defineEmits<{
    remove: [id: string]
    update: [id: string, task: TaskUpdate]
    changeDate: [id: string, date: Temporal.PlainDate]
    openChangeDateDialog: [id: string, currentDate: string]
    dismiss: [id: string]
}>()

const groupedTasks = computed(() => {
    const dates = props.overdueTasks
        .toSorted((a, b) => Temporal.PlainDate.compare(a.date, b.date))
        .map((task) => {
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
</script>

<template>
    <Drawer
        title="Overdue tasks list"
        description="Tasks that are past their due date"
        :is-title-hidden="true"
        :is-description-hidden="true"
        body-class="p-0"
    >
        <template #trigger>
            <Button
                icon="alert"
                icon-position="end"
                intent="destructive"
                class="w-full"
            >
                {{ totalTasks }} overdue tasks from {{ totalDueDates }} previous
                days
            </Button>
        </template>

        <OverdueTasks
            :grouped-tasks="groupedTasks"
            class="max-h-[70vh] overflow-y-scroll pb-4"
            @remove="(e) => emit('remove', e)"
            @update="(...args) => emit('update', ...args)"
            @change-date="(...args) => emit('changeDate', ...args)"
            @open-change-date-dialog="
                (...args) => emit('openChangeDateDialog', ...args)
            "
            @dismiss="(e) => emit('dismiss', e)"
        />
    </Drawer>
</template>
