<script lang="ts">
import type { HTMLAttributes } from 'vue'
import { generateKeyBetween } from 'fractional-indexing'
import { createContext } from 'reka-ui'
import { Temporal } from 'temporal-polyfill'

import type {
    TaskInsertClient,
    TaskSelect,
    TaskUpdate,
} from '~~/shared/types/database/task'
import type { DateStatus } from '~/components/task-list-header.vue'
import { logger } from '~~/shared/utils/logger'
import DayTaskTransition from '~/components/day-task-transition.vue'
import DayTask from '~/components/day-task.vue'
import ReportTaskDateDrawer from '~/components/report-task-date-drawer.vue'
import { SlideDirection } from '~/types/slide-direction'
import { fractionalIndexSort } from '~/utils/fractionnal-indexing'

export const [injectTasksRootContext, provideTasksRootContext] = createContext<{
    isShrinked: boolean
    bgClass: string
}>('TasksRoot')
</script>

<script lang="ts" setup>
interface Props {
    tasks: TaskSelect[] | readonly TaskSelect[]
    overdueTasks: TaskSelect[]
    isShrinked?: boolean
    class?: HTMLAttributes['class']
    bgClass?: HTMLAttributes['class']
    daytaskClass?: HTMLAttributes['class']
}

const activeDate = defineModel<Temporal.PlainDate>('date', { required: true })

const props = defineProps<Props>()

const emit = defineEmits<{
    addTask: [task: TaskInsertClient]
    removeTask: [id: string]
    updateTask: [id: string, fields: TaskUpdate]
    dismissOverdueTask: [id: string]
}>()

provideTasksRootContext({
    isShrinked: props.isShrinked,
    bgClass: props.bgClass,
})

const transitionDirection = ref<SlideDirection | undefined>(undefined)

function goToDay(date: Temporal.PlainDate) {
    if (Temporal.PlainDate.compare(date, activeDate.value) < 0) {
        transitionDirection.value = SlideDirection.left
    } else if (Temporal.PlainDate.compare(date, activeDate.value) > 0) {
        transitionDirection.value = SlideDirection.right
    }

    activeDate.value = date
}

const activeTasks = computed(() => {
    return props.tasks.filter((task) => {
        const taskDate = Temporal.PlainDate.from(task.date)
        return taskDate.equals(activeDate.value)
    })
})

const dateStatusMap = computed(() => {
    const dates = props.tasks
        .toSorted((a, b) => Temporal.PlainDate.compare(a.date, b.date))
        .map((task) => {
            return task.date
        })
    const uniqueDates = new Set(dates)

    const map = new Map<string, DateStatus>()
    for (const date of uniqueDates) {
        const tasksForDate = props.tasks.filter((task) => task.date === date)
        const totalPending =
            tasksForDate?.filter((task) => task.status === 'pending').length
            ?? 0
        const totalCompleted =
            tasksForDate?.filter((task) => task.status === 'completed').length
            ?? 0
        if (
            totalPending > 0
            && Temporal.PlainDate.compare(date, Temporal.Now.plainDateISO()) < 0
        ) {
            map.set(date, 'overdue')
        } else if (totalPending > 0 && totalCompleted > 0) {
            map.set(date, 'pending-completed')
        } else if (totalPending > 0) {
            map.set(date, 'pending')
        } else if (totalCompleted > 0) {
            map.set(date, 'completed')
        }
    }

    return map
})

function changeTaskDate(id: string, newDate: Temporal.PlainDate) {
    const task = props.tasks.find((t) => t.id === id)
    if (!task) {
        return
    }

    const tasksNewDate = props.tasks
        .filter((t) => {
            const taskDate = Temporal.PlainDate.from(t.date)
            return taskDate.equals(newDate)
        })
        .filter((t) => t.status === task.status)
        .toSorted((a, b) => fractionalIndexSort(a.sortKey, b.sortKey))

    const [firstTask] = tasksNewDate
    const sortKeyBelow = firstTask?.sortKey ?? undefined
    const sortKey = generateKeyBetween(undefined, sortKeyBelow)
    const fields: TaskUpdate = {
        date: newDate.toString(),
        sortKey,
    }
    emit('updateTask', id, fields)
    goToDay(newDate)
}

const taskToReport = ref<TaskSelect | undefined>(undefined)
function onOpenChangeDateDialog(id: string, currentDate: string) {
    const task = props.tasks.find((task) => task.id === id)
    if (task === undefined) {
        logger.warn('Task not found for change date dialog')
        return
    }

    taskToReport.value = { ...task, date: currentDate }
}
function updateDialogDate(date: Temporal.PlainDate) {
    if (taskToReport.value === undefined) {
        logger.error('Report task date drawer is not open')
        return
    }

    taskToReport.value.date = date.toString()
    changeTaskDate(taskToReport.value.id, date)
}
</script>

<template>
    <main
        :class="
            cn(
                'relative flex w-full justify-center',
                props.isShrinked ? 'scale-80' : '',
                props.class,
            )
        "
    >
        <DayTaskTransition v-model:direction="transitionDirection">
            <DayTask
                :key="activeDate.toString()"
                :date="activeDate"
                :tasks="activeTasks"
                :date-status-map="dateStatusMap"
                :overdue-tasks="props.overdueTasks"
                :class="cn('absolute', props.daytaskClass)"
                @to-day="(date) => goToDay(date)"
                @add-task="(e) => emit('addTask', e)"
                @remove-task="(e) => emit('removeTask', e)"
                @update-task="(...args) => emit('updateTask', ...args)"
                @change-task-date="(...args) => changeTaskDate(...args)"
                @open-change-date-dialog="
                    (...args) => onOpenChangeDateDialog(...args)
                "
                @dismiss-overdue-task="(id) => emit('dismissOverdueTask', id)"
            />
        </DayTaskTransition>
    </main>

    <ReportTaskDateDrawer
        v-if="taskToReport !== undefined"
        :open="taskToReport !== undefined"
        :task="taskToReport"
        :nested-drawer="true"
        @report-date="(_id, date) => updateDialogDate(date)"
        @close="() => (taskToReport = undefined)"
    >
    </ReportTaskDateDrawer>
</template>
