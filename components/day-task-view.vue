<script lang="ts">
export const [injectTasksRootContext, provideTasksRootContext] = createContext<{
    isShrinked: boolean
    bgClass: string
}>('TasksRoot')
</script>

<script lang="ts" setup>
import type { HTMLAttributes } from 'vue'
import { generateKeyBetween } from 'fractional-indexing'
import { createContext } from 'reka-ui'
import { Temporal } from 'temporal-polyfill'

interface Props {
    tasks: TaskSelect[] | Readonly<TaskSelect[]>
    isShrinked?: boolean
    class?: HTMLAttributes['class']
    bgClass?: HTMLAttributes['class']
    daytaskClass?: HTMLAttributes['class']
}

const currentDate = defineModel<Temporal.PlainDate>('date', { required: true })

const props = withDefaults(defineProps<Props>(), {
    isShrinked: false,
})

provideTasksRootContext({
    isShrinked: props.isShrinked,
    bgClass: props.bgClass,
})

const emit = defineEmits<{
    addTask: [task: TaskInsertClient]
    removeTask: [id: TaskDelete]
    updateTask: [update: TaskUpdatePayloadClient]
}>()

const transitionDirection = ref<SlideDirection | undefined>(undefined)

function goToDay(date: Temporal.PlainDate) {
    if (Temporal.PlainDate.compare(date, currentDate.value) < 0) {
        transitionDirection.value = SlideDirection.left
    } else if (Temporal.PlainDate.compare(date, currentDate.value) > 0) {
        transitionDirection.value = SlideDirection.right
    }

    currentDate.value = date
}

const currentTasks = computed(() => {
    return props.tasks.filter((task) => {
        const taskDate = Temporal.PlainDate.from(task.date)
        return taskDate.equals(currentDate.value)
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
    const fields: TaskUpdateClient = {
        date: newDate.toString(),
        sortKey,
    }
    emit('updateTask', { id, fields })
    goToDay(newDate)
}

type ChangeDate = {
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
    <!-- min-h-screen -->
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
                :key="currentDate.toString()"
                :date="currentDate"
                :tasks="currentTasks"
                :class="cn('absolute', props.daytaskClass)"
                @to-day="goToDay"
                @add-task="emit('addTask', $event)"
                @remove-task="emit('removeTask', $event)"
                @update-task="
                    (id, fields) => emit('updateTask', { id, fields })
                "
                @change-task-date="changeTaskDate"
                @open-change-date-dialog="onOpenChangeDateDialog"
            />
        </DayTaskTransition>
    </main>

    <ChangeDateDialog
        v-if="changeDateDialog !== undefined"
        :open="changeDateDialog !== undefined"
        :date="changeDateDialog.date"
        :task-title="changeDateDialog.taskTitle"
        @update-date="updateDialogDate"
        @close="changeDateDialog = undefined"
    >
    </ChangeDateDialog>
</template>
