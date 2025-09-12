<script setup lang="ts">
import { Temporal } from 'temporal-polyfill'

import type { TaskSelect, TaskUpdate } from '~~/shared/types/database/task'
import Task from '~/components/task.vue'
import Button from '~/components/ui/button/button.vue'
import Drawer from '~/components/ui/drawer/drawer.vue'

const props = defineProps<{
    overdueTasks: TaskSelect[]
}>()
const emit = defineEmits<{
    remove: [id: string]
    update: [id: string, task: TaskUpdate]
}>()
const totalTasks = computed(() => props.overdueTasks.length)

const tasksByDate = computed(() => {
    const dates = props.overdueTasks.map((task) => {
        return task.date
    })
    const uniqueDates = [...new Set(dates)]

    return uniqueDates.map((date) => {
        return {
            date: Temporal.PlainDate.from(date),
            tasks: props.overdueTasks.filter((task) => task.date === date),
        }
    })
})
</script>

<template>
    <Drawer
        :title="`${totalTasks} overdue tasks`"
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
                {{ totalTasks }} overdue tasks
            </Button>
        </template>

        <ul
            class="flex max-h-[70vh] flex-col items-center gap-5 overflow-y-scroll pb-4"
        >
            <li
                v-for="tasks in tasksByDate"
                :key="tasks.date.toString()"
                class="flex flex-col items-center gap-2"
            >
                <h2 class="text-lg font-semibold">
                    {{
                        tasks.date.toLocaleString(undefined, {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                        })
                    }}
                </h2>

                <ul
                    v-auto-animate="{ duration: 100, easing: 'ease-out' }"
                    class="flex flex-col gap-5"
                >
                    <Task
                        v-for="task in tasks.tasks"
                        :key="task.id"
                        :task="task"
                        :disable-move="true"
                        intent="pending"
                        class="w-full sm:w-lg"
                        @update="(t) => emit('update', task.id, t)"
                        @remove="() => emit('remove', task.id)"
                    />
                </ul>
            </li>
        </ul>
    </Drawer>
</template>
