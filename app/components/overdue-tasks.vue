<script lang="ts" setup>
import type { ClassValue } from 'tailwind-variants/lite'
import type { HTMLAttributes } from 'vue'
import { Temporal } from 'temporal-polyfill'
import { useDateFormat, useNow } from '@vueuse/core'

import type { TaskSelect, TaskUpdate } from '~~/shared/types/database/task'
import type { DateStatus } from '~/components/task-list-header.vue'
import ReportTaskDateDrawer from '~/components/report-task-date-drawer.vue'
import Task from '~/components/task.vue'
import Button from '~/components/ui/button/button.vue'
import Tooltip from '~/components/ui/tooltip.vue'
import { useLocale } from '~/composables/use-locale'

const props = defineProps<{
    groupedTasks: Map<string, TaskSelect[]>
    dateStatusMap: Map<string, DateStatus>
    class?: ClassValue
}>()
const emit = defineEmits<{
    remove: [id: string]
    update: [id: string, task: TaskUpdate]
    dismissAll: []
}>()

const now = useNow()
const currentDate = useDateFormat(now, 'YYYY-MM-DD')
const currentTemporalDate = computed(() =>
    Temporal.PlainDate.from(currentDate.value),
)
const locale = useLocale()

const taskToReport = ref<TaskSelect | undefined>(undefined)

function reportAllToToday() {
    for (const tasks of props.groupedTasks.values()) {
        reportToToday(tasks)
    }
}
function reportToToday(tasks: TaskSelect[]) {
    for (const task of tasks) {
        emit('update', task.id, {
            date: currentTemporalDate.value.toString(),
        })
    }
}
</script>

<template>
    <ul :class="cn('flex flex-col items-center gap-5', props.class)">
        <li class="group flex w-full sm:w-lg">
            <Tooltip
                :content="`Report all tasks to ${currentTemporalDate.toLocaleString(locale, { month: 'long', day: 'numeric', year: 'numeric' })}`"
            >
                <Button
                    icon="calendar"
                    intent="primary"
                    :is-grouped="true"
                    class="w-full"
                    @click="reportAllToToday"
                >
                    Report All to Today
                </Button>
            </Tooltip>
            <Tooltip content="Dismiss All Tasks">
                <Button
                    icon="close"
                    intent="primary"
                    :is-grouped="true"
                    class="w-full"
                    @click="emit('dismissAll')"
                >
                    Dismiss
                </Button>
            </Tooltip>
        </li>

        <li
            v-for="[date, tasks] in props.groupedTasks"
            :key="date"
            class="flex flex-col items-center gap-5"
        >
            <h2 class="flex w-full flex-col">
                <div class="group">
                    <Button
                        intent="secondary"
                        :is-grouped="true"
                        class="w-full"
                    >
                        {{
                            Temporal.PlainDate.from(date).toLocaleString(
                                locale,
                                {
                                    weekday: 'long',
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric',
                                },
                            )
                        }}
                    </Button>
                </div>
                <div class="group flex">
                    <Button
                        icon="calendar"
                        intent="secondary"
                        :is-grouped="true"
                        class="w-full"
                        @click="reportToToday(tasks)"
                    >
                        Report All to Today
                    </Button>
                    <Button
                        icon="line-md:my-location"
                        intent="secondary"
                        :is-grouped="true"
                        class="w-full"
                    >
                        Report All to ...
                    </Button>
                </div>
            </h2>

            <ul
                v-auto-animate="{ duration: 100, easing: 'ease-out' }"
                class="flex flex-col gap-5"
            >
                <Task
                    v-for="task in tasks"
                    :key="task.id"
                    as="li"
                    :task="task"
                    :disable-move="true"
                    intent="pending"
                    class="w-full sm:w-lg"
                    @update="emit('update', task.id, $event)"
                    @remove="emit('remove', task.id)"
                    @open-change-date-dialog="taskToReport = task"
                >
                    <template #extra>
                        <div class="group flex">
                            <Tooltip
                                :content="`Report to ${currentTemporalDate.toLocaleString(locale, { month: 'long', day: 'numeric', year: 'numeric' })}`"
                            >
                                <Button
                                    icon="calendar"
                                    intent="pending"
                                    size="sm"
                                    :is-grouped="true"
                                    class="w-full"
                                    @click="
                                        emit('update', task.id, {
                                            date: currentTemporalDate.toString(),
                                        })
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
                                    @click="taskToReport = task"
                                >
                                    Report to ...
                                </Button>
                            </Tooltip>
                        </div>
                    </template>
                </Task>
                <!-- <TestTask
                    v-for="task in tasks"
                    :key="task.id"
                    :task="task"
                ></TestTask> -->
            </ul>
        </li>
    </ul>

    <ReportTaskDateDrawer
        v-if="taskToReport !== undefined"
        :open="taskToReport !== undefined"
        :task="taskToReport"
        :date-status-map="dateStatusMap"
        :nested-drawer="true"
        @report-date="
            (id, date) => {
                if (taskToReport !== undefined) {
                    taskToReport.date = date.toString()
                }
                emit('update', id, { date: date.toString() })
            }
        "
        @close="taskToReport = undefined"
    >
    </ReportTaskDateDrawer>
</template>
