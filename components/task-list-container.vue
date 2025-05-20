<script lang="ts" setup>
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
    taskListFiltered.value.filter((task) => task.status === 'pending'),
)
const completedTasks = computed(() =>
    taskListFiltered.value.filter((task) => task.status === 'completed'),
)

const pendingTaskList = useTemplateRef('pendingTaskList')
const completedTaskList = useTemplateRef('completedTaskList')
function addPendingTask() {
    const task: TaskInsertClient = {
        id: crypto.randomUUID(),
        index: pendingTasks.value.length,
        date: props.date.toString(),
        status: 'pending',
    }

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

    const [removeList, addList] =
        status === 'pending' ?
            [completedTaskList.value, pendingTaskList.value]
        :   [pendingTaskList.value, completedTaskList.value]

    if (removeList === null || addList === null) {
        logger.error('Component not fully mounted')
        return
    }

    removeList.deleteItem(id)
    const newTask = { ...task, index: 0, status }
    addList.addItem(newTask)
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
