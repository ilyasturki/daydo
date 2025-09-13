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
import type { FocusedTaskContext } from '~/utils/inject'
import { logger } from '~~/shared/utils/logger'
import OverdueTaskDrawer from '~/components/overdue-task-drawer.vue'
import ReportTaskDateDrawer from '~/components/report-task-date-drawer.vue'
import TaskListContainer from '~/components/task-list-container.vue'
import TaskListHeader from '~/components/task-list-header.vue'
import Button from '~/components/ui/button/button.vue'
import { useOverdueTasks } from '~/composables/data/use-overdue-tasks'
import { SlideDirection } from '~/types/slide-direction'
import { fractionalIndexSort } from '~/utils/fractionnal-indexing'
import { focusedTask } from '~/utils/inject'

export const [injectTasksRootContext, provideTasksRootContext] = createContext<{
    isShrinked: boolean
    bgClass: string
}>('TasksRoot')
</script>

<script lang="ts" setup>
interface Props {
    tasks: TaskSelect[] | readonly TaskSelect[]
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
}>()

provideTasksRootContext({
    isShrinked: props.isShrinked,
    bgClass: props.bgClass,
})

const activeTasks = computed(() => {
    return props.tasks
        .filter((task) => {
            const taskDate = Temporal.PlainDate.from(task.date)
            return taskDate.equals(activeDate.value)
        })
        .toSorted((a, b) => fractionalIndexSort(a.sortKey, b.sortKey))
})

const pendingTasks = computed(() =>
    activeTasks.value.filter((task) => task.status === 'pending'),
)
const completedTasks = computed(() =>
    activeTasks.value.filter((task) => task.status === 'completed'),
)

const transitionDirection = ref<SlideDirection | undefined>(undefined)

function focusDate(date: Temporal.PlainDate) {
    if (Temporal.PlainDate.compare(date, activeDate.value) < 0) {
        transitionDirection.value = SlideDirection.left
    } else if (Temporal.PlainDate.compare(date, activeDate.value) > 0) {
        transitionDirection.value = SlideDirection.right
    }

    activeDate.value = date
}

const { tasks } = toRefs(props)
const { overdueTasks, overdueTasksAll, dismissTask } = useOverdueTasks(tasks)
const isOverdueVisible = ref(false)
const isOverdueAll = ref(false)
const overdueTaskList = computed(() => {
    if (isOverdueAll.value) {
        return overdueTasksAll.value
    }
    return overdueTasks.value
})
function showAllOverdueTasks() {
    isOverdueAll.value = true
    isOverdueVisible.value = true
}

const dateStatusMap = computed(() => {
    const today = Temporal.Now.plainDateISO()
    const statusMap = new Map<string, DateStatus>()
    const dateCounts = new Map<string, { pending: number; completed: number }>()

    for (const task of props.tasks) {
        const existing = dateCounts.get(task.date) || {
            pending: 0,
            completed: 0,
        }
        if (task.status === 'pending') {
            existing.pending++
        } else if (task.status === 'completed') {
            existing.completed++
        }
        dateCounts.set(task.date, existing)
    }

    for (const [date, { pending, completed }] of dateCounts) {
        if (pending > 0 && Temporal.PlainDate.compare(date, today) < 0) {
            statusMap.set(date, 'overdue')
        } else if (pending > 0 && completed > 0) {
            statusMap.set(date, 'pending-completed')
        } else if (pending > 0) {
            statusMap.set(date, 'pending')
        } else if (completed > 0) {
            statusMap.set(date, 'completed')
        }
    }

    return statusMap
})

function isTaskEmpty(task: TaskSelect) {
    return (
        (task.title === null || task.title === '')
        && (task.description === null || task.description === '')
    )
}

const focusedTaskId = ref<string | undefined>(undefined)
provide<FocusedTaskContext>(focusedTask, {
    taskId: readonly(focusedTaskId),
    clearFocus: () => {
        focusedTaskId.value = undefined
    },
})

function addPendingTask() {
    const firstPendingTask = pendingTasks.value.at(0)
    // The new task will be added before the first pending task
    const sortKey = generateKeyBetween(
        undefined,
        firstPendingTask?.sortKey ?? undefined,
    )

    const taskId = crypto.randomUUID()
    const newTask: TaskInsertClient = {
        id: taskId,
        sortKey,
        date: activeDate.value.toString(),
        status: 'pending',
    }

    let removedTaskId
    if (firstPendingTask !== undefined && isTaskEmpty(firstPendingTask)) {
        removedTaskId = firstPendingTask.id
    }

    focusedTaskId.value = taskId
    emit('addTask', newTask)
    // To not have duplicate empty tasks
    if (removedTaskId !== undefined) {
        emit('removeTask', removedTaskId)
    }
}

function updateTask(id: string, fields: TaskUpdate) {
    if (fields.date !== undefined) {
        focusDate(Temporal.PlainDate.from(fields.date))
    }
    emit('updateTask', id, fields)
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
    updateTask(taskToReport.value.id, { date: taskToReport.value.date })
}

const hasOverdueTask = computed(() => {
    const isDatePassed =
        Temporal.PlainDate.compare(
            activeDate.value,
            Temporal.Now.plainDateISO(),
        ) < 0
    return isDatePassed && pendingTasks.value.length > 0
})
</script>

<template>
    <main
        :class="
            cn(
                'flex w-full justify-center',
                props.isShrinked ? 'scale-80' : '',
                props.class,
            )
        "
    >
        <div :class="cn('flex flex-col gap-5', props.daytaskClass)">
            <TaskListHeader
                v-model:date="activeDate"
                :date-status-map="dateStatusMap"
                :has-overdue-tasks="hasOverdueTask"
                intent="primary"
            />

            <OverdueTaskDrawer
                v-model:open="isOverdueVisible"
                :remove-trigger="overdueTasks.length <= 0"
                :overdue-tasks="overdueTaskList"
                @update="(...args) => emit('updateTask', ...args)"
                @remove="emit('removeTask', $event)"
                @dismiss="dismissTask"
                @close="isOverdueAll = false"
            />

            <div class="flex w-full gap-2">
                <Button
                    icon="plus"
                    intent="secondary"
                    size="sm"
                    class="grow"
                    @click="addPendingTask"
                >
                    Add Task
                </Button>
                <Button
                    v-if="
                        overdueTasks.length !== overdueTasksAll.length
                        && overdueTasksAll.length > 0
                    "
                    intent="destructive"
                    size="sm"
                    @click="showAllOverdueTasks"
                >
                    {{ overdueTasksAll.length }} Overdue
                </Button>
            </div>

            <TaskListContainer
                :pending-tasks="pendingTasks"
                :completed-tasks="completedTasks"
                @update="(...args) => emit('updateTask', ...args)"
                @remove="emit('removeTask', $event)"
                @open-change-date-dialog="onOpenChangeDateDialog"
            />
        </div>
    </main>

    <ReportTaskDateDrawer
        v-if="taskToReport !== undefined"
        :open="taskToReport !== undefined"
        :task="taskToReport"
        :nested-drawer="true"
        @report-date="(_id, date) => updateDialogDate(date)"
        @close="taskToReport = undefined"
    >
    </ReportTaskDateDrawer>
</template>
