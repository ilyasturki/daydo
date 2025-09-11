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
import { logger } from '~~/shared/utils/logger'
import ChangeDateDialog from '~/components/change-date-dialog.vue'
import DayTaskTransition from '~/components/day-task-transition.vue'
import DayTask from '~/components/day-task.vue'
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

const transitionDirection = ref<SlideDirection | undefined>(undefined)

function goToDay(date: Temporal.PlainDate) {
    if (Temporal.PlainDate.compare(date, activeDate.value) < 0) {
        transitionDirection.value = SlideDirection.left
    } else if (Temporal.PlainDate.compare(date, activeDate.value) > 0) {
        transitionDirection.value = SlideDirection.right
    }

    activeDate.value = date
}

const currentTasks = computed(() => {
    return props.tasks.filter((task) => {
        const taskDate = Temporal.PlainDate.from(task.date)
        return taskDate.equals(activeDate.value)
    })
})

const overdueTasks = computed(() => {
    return props.tasks.filter((task) => {
        if (task.status !== 'pending') {
            return false
        }

        const taskDate = Temporal.PlainDate.from(task.date)
        const result = Temporal.PlainDate.compare(
            taskDate,
            Temporal.Now.plainDateISO(),
        )
        const isOverdue = result < 0
        return isOverdue
    })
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

    const firstTask = tasksNewDate.at(0)
    const sortKeyBelow = firstTask?.sortKey ?? undefined
    const sortKey = generateKeyBetween(undefined, sortKeyBelow)
    const fields: TaskUpdate = {
        date: newDate.toString(),
        sortKey,
    }
    emit('updateTask', id, fields)
    goToDay(newDate)
}

interface ChangeDate {
    id: string
    date: string
    taskTitle: string
}

const changeDateDialog = ref<ChangeDate | undefined>(undefined)
function onOpenChangeDateDialog(id: string, currentDate: string) {
    changeDateDialog.value = {
        id,
        date: currentDate,
        taskTitle: props.tasks.find((task) => task.id === id)?.title ?? '',
    }
}
function updateDialogDate(date: Temporal.PlainDate) {
    if (changeDateDialog.value === undefined) {
        logger.error('Change date dialog is not open')
        return
    }

    changeDateDialog.value.date = date.toString()
    changeTaskDate(changeDateDialog.value.id, date)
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
                :tasks="currentTasks"
                :overdue-tasks="overdueTasks"
                :class="cn('absolute', props.daytaskClass)"
                @to-day="(date) => goToDay(date)"
                @add-task="(e) => emit('addTask', e)"
                @remove-task="(e) => emit('removeTask', e)"
                @update-task="(...args) => emit('updateTask', ...args)"
                @change-task-date="(...args) => changeTaskDate(...args)"
                @open-change-date-dialog="
                    (...args) => onOpenChangeDateDialog(...args)
                "
            />
        </DayTaskTransition>
    </main>

    <ChangeDateDialog
        v-if="changeDateDialog !== undefined"
        :open="changeDateDialog !== undefined"
        :date="changeDateDialog.date"
        :task-title="changeDateDialog.taskTitle"
        @update-date="(date) => updateDialogDate(date)"
        @close="() => (changeDateDialog = undefined)"
    >
    </ChangeDateDialog>
</template>
