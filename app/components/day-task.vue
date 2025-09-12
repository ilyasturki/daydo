<script lang="ts" setup>
import type { HTMLAttributes } from 'vue'
import { generateKeyBetween } from 'fractional-indexing'
import { Temporal } from 'temporal-polyfill'

import type {
    TaskInsertClient,
    TaskSelect,
    TaskUpdate,
} from '~~/shared/types/database/task'
import type { DateStatus } from '~/components/task-list-header.vue'
import type { FocusedTaskContext } from '~/utils/inject'
import OverdueTaskBanner from '~/components/overdue-task-banner.vue'
import TaskListContainer from '~/components/task-list-container.vue'
import TaskListHeader from '~/components/task-list-header.vue'
import Button from '~/components/ui/button/button.vue'
import { fractionalIndexSort } from '~/utils/fractionnal-indexing'
import { focusedTask } from '~/utils/inject'

const props = defineProps<{
    tasks: TaskSelect[] | readonly TaskSelect[]
    dateStatusMap: Map<string, DateStatus>
    overdueTasks: TaskSelect[]
    date: Temporal.PlainDate
    class?: HTMLAttributes['class']
}>()
const emit = defineEmits<{
    toDay: [date: Temporal.PlainDate]
    addTask: [task: TaskInsertClient]
    removeTask: [id: string]
    updateTask: [id: string, task: TaskUpdate]
    changeTaskDate: [id: string, date: Temporal.PlainDate]
    openChangeDateDialog: [id: string, currentDate: string]
    dismissOverdueTask: [id: string]
}>()

const sortedTasks = computed(() =>
    props.tasks.toSorted((a, b) => fractionalIndexSort(a.sortKey, b.sortKey)),
)

const pendingTasksSorted = computed(() =>
    sortedTasks.value.filter((task) => task.status === 'pending'),
)
const completedTasksSorted = computed(() =>
    sortedTasks.value.filter((task) => task.status === 'completed'),
)

function isEmpty(task: TaskSelect) {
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
    const firstPendingTask = pendingTasksSorted.value.at(0)
    // The new task will be added before the first pending task
    const sortKey = generateKeyBetween(
        undefined,
        firstPendingTask?.sortKey ?? undefined,
    )

    const taskId = crypto.randomUUID()
    const newTask: TaskInsertClient = {
        id: taskId,
        sortKey,
        date: props.date.toString(),
        status: 'pending',
    }

    let removedTaskId
    if (firstPendingTask !== undefined && isEmpty(firstPendingTask)) {
        removedTaskId = firstPendingTask.id
    }

    focusedTaskId.value = taskId
    emit('addTask', newTask)
    // To not have duplicate empty tasks
    if (removedTaskId !== undefined) {
        emit('removeTask', removedTaskId)
    }
}

const hasOverdueTask = computed(() => {
    return (
        Temporal.PlainDate.compare(props.date, Temporal.Now.plainDateISO()) < 0
        && pendingTasksSorted.value.length > 0
    )
})
</script>

<template>
    <div :class="cn('flex flex-col gap-5', props.class)">
        <TaskListHeader
            :date-status-map="props.dateStatusMap"
            :date="props.date"
            :has-overdue-tasks="hasOverdueTask"
            intent="primary"
            @update:date="(e) => emit('toDay', e)"
        />

        <OverdueTaskBanner
            v-if="props.overdueTasks.length > 0"
            :overdue-tasks="props.overdueTasks"
            @update="(...args) => emit('updateTask', ...args)"
            @remove="(id) => emit('removeTask', id)"
            @change-date="(...args) => emit('changeTaskDate', ...args)"
            @open-change-date-dialog="
                (...args) => emit('openChangeDateDialog', ...args)
            "
            @dismiss="(id) => emit('dismissOverdueTask', id)"
        />

        <Button
            icon="plus"
            intent="secondary"
            size="sm"
            @click="() => addPendingTask()"
        >
            Add Task
        </Button>

        <TaskListContainer
            :pending-tasks="pendingTasksSorted"
            :completed-tasks="completedTasksSorted"
            :date="props.date"
            @update="(...args) => emit('updateTask', ...args)"
            @remove="(id) => emit('removeTask', id)"
            @change-date="(...args) => emit('changeTaskDate', ...args)"
            @open-change-date-dialog="
                (...args) => emit('openChangeDateDialog', ...args)
            "
        />
    </div>
</template>
