<script lang="ts" setup>
import { generateKeyBetween } from 'fractional-indexing'
import { Temporal } from 'temporal-polyfill'

interface Props {
    date: Temporal.PlainDate
}

const props = defineProps<Props>()

enum Direction {
    left,
    right,
}
const transitionDirection = ref<Direction | undefined>(undefined)

const enterClass = computed((): string => {
    const classes = tw`motion-opacity-in-0 motion-ease-spring-smooth motion-duration-300`

    if (transitionDirection.value === Direction.left) {
        return classes + ' -motion-translate-x-in-100'
    } else if (transitionDirection.value === Direction.right) {
        return classes + ' motion-translate-x-in-100'
    }

    return classes.toString()
})
const leaveClass = computed((): string => {
    const classes = tw`motion-opacity-out-0 motion-ease-spring-smooth motion-duration-300`

    if (transitionDirection.value === Direction.left) {
        return classes + ' motion-translate-x-out-100'
    } else if (transitionDirection.value === Direction.right) {
        return classes + ' -motion-translate-x-out-100'
    }

    return classes.toString()
})

function goToDay(date: Temporal.PlainDate) {
    if (Temporal.PlainDate.compare(date, props.date) < 0) {
        transitionDirection.value = Direction.left
    } else if (Temporal.PlainDate.compare(date, props.date) > 0) {
        transitionDirection.value = Direction.right
    }

    emit('toDay', date)
}

const { tasks, addTask, removeTask, updateTask } = useTasks()

const currentTasks = computed(() => {
    return tasks.value.filter((task) => {
        const taskDate = Temporal.PlainDate.from(task.date)
        return taskDate.equals(props.date)
    })
})

function changeTaskDate(id: string, newDate: Temporal.PlainDate) {
    const task = tasks.value.find((t) => t.id === id)
    if (!task) {
        return
    }

    const tasksNewDate = tasks.value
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
    updateTask({ id, fields })
    goToDay(newDate)
}

type ChangeDate =
    | {
          id: string
          date: string
      }
    | undefined
const changeDateDialog = ref<ChangeDate>(undefined)
function onOpenChangeDateDialog(id: string, currentDate: string) {
    changeDateDialog.value = {
        id,
        date: currentDate,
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

const emit = defineEmits<{
    toDay: [date: Temporal.PlainDate]
}>()
</script>

<template>
    <main class="relative flex min-h-screen w-full justify-center">
        <Transition
            name="slide"
            :enter-active-class="enterClass"
            :leave-active-class="leaveClass"
        >
            <DayTask
                :key="date.toString()"
                :date="date"
                :tasks="currentTasks"
                class="absolute w-full p-3 sm:w-lg sm:p-5"
                @to-day="goToDay"
                @add-task="addTask"
                @remove-task="removeTask"
                @update-task="(id, fields) => updateTask({ id, fields })"
                @change-task-date="changeTaskDate"
                @open-change-date-dialog="onOpenChangeDateDialog"
            />
        </Transition>
    </main>

    <ChangeDateDialog
        v-if="changeDateDialog !== undefined"
        :open="changeDateDialog !== undefined"
        :date="changeDateDialog.date"
        @update-date="updateDialogDate"
        @close="changeDateDialog = undefined"
    >
    </ChangeDateDialog>
</template>
