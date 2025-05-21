<script lang="ts" setup>
import { generateKeyBetween } from 'fractional-indexing'
// Manual import for ide type inference
import { Temporal } from '#imports'

const props = defineProps<{
    taskList: TaskSelect[] | readonly TaskSelect[]
    date: Temporal.PlainDate
    isPreview: boolean
}>()

defineExpose({
    addPendingTask,
    onTaskChangeStatus,
})

// Can't use useArrayFilter because taskList is readonly
const taskListFiltered = computed(() => {
    return props.taskList.filter((task) => {
        const taskDate = Temporal.PlainDate.from(task.date)
        return taskDate.equals(props.date)
    })
})

const pendingTasks = computed(() =>
    taskListFiltered.value
        .filter((task) => task.status === 'pending')
        .toSorted((a, b) => fractionalIndexSort(a.sortKey, b.sortKey)),
)
const completedTasks = computed(() =>
    taskListFiltered.value
        .filter((task) => task.status === 'completed')
        .toSorted((a, b) => fractionalIndexSort(a.sortKey, b.sortKey)),
)

const pendingTaskList = useTemplateRef('pendingTaskList')
const completedTaskList = useTemplateRef('completedTaskList')

function getMaxIndex(taskList: TaskSelect[]) {
    const indexList = taskList.map((task) => task.index)
    return Math.max(...indexList)
}

function addPendingTask() {
    const firstPendingTask = pendingTasks.value.at(0)
    logger.debug('firstPendingTask', firstPendingTask)

    const task: TaskInsertClient = {
        id: crypto.randomUUID(),
        index: 0,
        sortKey: generateKeyBetween(
            undefined,
            pendingTasks.value.at(0)?.sortKey ?? undefined,
        ),
        date: props.date.toString(),
        status: 'pending',
    }

    logger.debug('Adding task', task.index)

    if (pendingTaskList.value === null) {
        logger.error('Component not fully mounted')
        return
    }
    pendingTaskList.value.addItem(task)
}

function onTaskChangeStatus(id: string, status: TaskStatus) {
    const task = taskListFiltered.value.find((task) => task.id === id)
    if (task === undefined) {
        logger.error("Can't change status, task not found", id)
        return
    }

    const pending = {
        component: pendingTaskList.value,
        list: pendingTasks.value,
    }
    const completed = {
        component: completedTaskList.value,
        list: completedTasks.value,
    }

    const [remove, add] =
        status === 'pending' ? [completed, pending] : [pending, completed]

    if (remove.component === null || add.component === null) {
        logger.error('Component not fully mounted')
        return
    }

    remove.component.deleteItem(id)
    const newTask = {
        ...task,
        index: getMaxIndex(add.list) + 1,
        status,
    }
    add.component.addItem(newTask)
}

const isThereAnyTask = computed(() => taskListFiltered.value.length > 0)
</script>

<template>
    <EmptyTaskList v-if="!isThereAnyTask" />
    <TaskList
        ref="pendingTaskList"
        :task-list="pendingTasks"
        :is-preview="props.isPreview"
        @change-status="onTaskChangeStatus"
    />

    <UiSeparator
        v-if="completedTasks.length > 0"
        label="COMPLETED"
    />

    <TaskList
        ref="completedTaskList"
        :task-list="completedTasks"
        :is-preview="props.isPreview"
        @change-status="onTaskChangeStatus"
    />
</template>
