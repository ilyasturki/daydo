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

const pendingTasksSorted = computed(() =>
    taskListFiltered.value
        .filter((task) => task.status === 'pending')
        .toSorted((a, b) => fractionalIndexSort(a.sortKey, b.sortKey)),
)
const completedTasksSorted = computed(() =>
    taskListFiltered.value
        .filter((task) => task.status === 'completed')
        .toSorted((a, b) => fractionalIndexSort(a.sortKey, b.sortKey)),
)

const pendingTasksRef = useTemplateRef('pendingTaskList')
const completedTaskRef = useTemplateRef('completedTaskList')

function addPendingTask() {
    const firstPendingTask = pendingTasksSorted.value.at(0)
    // The new task will be added before the first pending task
    const sortKeyBelow = firstPendingTask?.sortKey ?? undefined
    const sortKey = generateKeyBetween(undefined, sortKeyBelow)

    const task: TaskInsertClient = {
        id: crypto.randomUUID(),
        index: 0,
        sortKey,
        date: props.date.toString(),
        status: 'pending',
    }

    if (pendingTasksRef.value === null) {
        logger.error('Component not fully mounted')
        return
    }
    pendingTasksRef.value.addItem(task)
}

function onTaskChangeStatus(id: string, status: TaskStatus) {
    const task = taskListFiltered.value.find((task) => task.id === id)
    if (task === undefined) {
        logger.error("Can't change status, task not found", id)
        return
    }

    const pending = {
        component: pendingTasksRef.value,
        list: pendingTasksSorted.value,
    }
    const completed = {
        component: completedTaskRef.value,
        list: completedTasksSorted.value,
    }

    const [remove, add] =
        status === 'pending' ? [completed, pending] : [pending, completed]

    if (remove.component === null || add.component === null) {
        logger.error('Component not fully mounted')
        return
    }

    remove.component.deleteItem(id)

    const firstTask = add.list.at(0)
    // The new task will be added before the first pending task
    const sortKeyBelow = firstTask?.sortKey ?? undefined
    const sortKey = generateKeyBetween(undefined, sortKeyBelow)
    const newTask = {
        ...task,
        index: 0,
        sortKey,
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
        :task-list="pendingTasksSorted"
        :is-preview="props.isPreview"
        @change-status="onTaskChangeStatus"
    />

    <UiSeparator
        v-if="completedTasksSorted.length > 0"
        label="COMPLETED"
    />

    <TaskList
        ref="completedTaskList"
        :task-list="completedTasksSorted"
        :is-preview="props.isPreview"
        @change-status="onTaskChangeStatus"
    />
</template>
