<script setup lang="ts">
import { Temporal } from 'temporal-polyfill'

import type { TaskSelect, TaskUpdate } from '~~/shared/types/database/task'
import Task from '~/components/task.vue'
import Button from '~/components/ui/button/button.vue'
import Drawer from '~/components/ui/drawer/drawer.vue'
import Tooltip from '~/components/ui/tooltip.vue'

const props = defineProps<{
    overdueTasks: TaskSelect[]
}>()
const emit = defineEmits<{
    remove: [id: string]
    update: [id: string, task: TaskUpdate]
    changeDate: [id: string, date: Temporal.PlainDate]
    openChangeDateDialog: [id: string, currentDate: string]
}>()

const dismissedTaskIds = useLocalStorage<string[]>(
    'daydo-dismissed-overdue-tasks',
    [],
)

function dismissTask(taskId: string) {
    if (!dismissedTaskIds.value.includes(taskId)) {
        dismissedTaskIds.value.push(taskId)
    }
}
const visibleOverdueTasks = computed(() => {
    return props.overdueTasks.filter(
        (task) => !dismissedTaskIds.value.includes(task.id),
    )
})

const tasksByDate = computed(() => {
    const dates = visibleOverdueTasks.value
        .toSorted((a, b) => Temporal.PlainDate.compare(a.date, b.date))
        .map((task) => {
            return task.date
        })
    const uniqueDates = [...new Set(dates)]

    // TODO use a Map<>
    return uniqueDates.map((date) => {
        return {
            date: Temporal.PlainDate.from(date),
            tasks: visibleOverdueTasks.value.filter(
                (task) => task.date === date,
            ),
        }
    })
})

const totalTasks = computed(() => visibleOverdueTasks.value.length)
const totalDueDates = computed(() => tasksByDate.value.length)

const now = useNow()
const currentDate = useDateFormat(now, 'YYYY-MM-DD')
const currentTemporalDate = computed(() =>
    Temporal.PlainDate.from(currentDate.value),
)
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
                    >
                        <template #extra>
                            <div class="group flex">
                                <Tooltip
                                    :content="`Report to ${currentTemporalDate.toLocaleString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}`"
                                >
                                    <Button
                                        icon="calendar"
                                        intent="pending"
                                        size="sm"
                                        :is-grouped="true"
                                        class="w-full"
                                        @click="
                                            () =>
                                                emit(
                                                    'changeDate',
                                                    task.id,
                                                    currentTemporalDate,
                                                )
                                        "
                                    >
                                        Report to Today
                                    </Button>
                                </Tooltip>
                                <Tooltip content="Open date picker">
                                    <Button
                                        icon="line-md:my-location"
                                        intent="pending"
                                        size="sm"
                                        :is-grouped="true"
                                        class="w-full"
                                        @click="
                                            () =>
                                                emit(
                                                    'openChangeDateDialog',
                                                    task.id,
                                                    task.date,
                                                )
                                        "
                                    >
                                        Report to ...
                                    </Button>
                                </Tooltip>
                                <Tooltip content="Dismiss task">
                                    <Button
                                        icon="close"
                                        intent="pending"
                                        size="sm"
                                        :is-grouped="true"
                                        class="w-full"
                                        @click="() => dismissTask(task.id)"
                                    >
                                        Dismiss
                                    </Button>
                                </Tooltip>
                            </div>
                        </template>
                    </Task>
                </ul>
            </li>
        </ul>
    </Drawer>
</template>
