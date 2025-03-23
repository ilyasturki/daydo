<script lang="ts" setup>
const props = defineProps<{
    taskList: TaskSelect[]
    isPreview?: boolean
}>()
const emit = defineEmits<{
    changeStatus: [id: string, status: TaskStatus]
}>()

const { taskList } = toRefs(props)
const {
    itemsSorted: taskListSorted,
    addItem,
    deleteItem,
    reorderItems,
} = useTaskListOrder(taskList)

defineExpose({
    addItem,
    deleteItem,
})

function moveDown(id: string) {
    const task = taskListSorted.value.find((task) => task.id === id)
    if (!task) {
        logger.error('Task not found', id)
        return
    }

    const newIndex = task.index + 1
    if (newIndex >= taskListSorted.value.length) {
        return
    }

    reorderItems(id, newIndex)
}

function moveUp(id: string) {
    const task = taskListSorted.value.find((task) => task.id === id)
    if (!task) {
        logger.error('Task not found', id)
        return
    }

    const newIndex = task.index - 1
    if (newIndex < 0) {
        return
    }

    reorderItems(id, newIndex)
}

function changeStatus(id: string, status: TaskStatus) {
    emit('changeStatus', id, status)
}
</script>

<template>
    <ul
        v-auto-animate="{ duration: 100, easing: 'ease-out' }"
        class="flex flex-col gap-5"
    >
        <Task
            v-for="task in taskListSorted"
            :key="task.id"
            :is-preview="props.isPreview"
            :task="task"
            :is-first="task.index === 0"
            :is-last="task.index === taskList.length - 1"
            @remove="deleteItem"
            @move-down="moveDown"
            @move-up="moveUp"
            @change-status="changeStatus"
        />
    </ul>
</template>
