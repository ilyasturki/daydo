<script lang="ts" setup>
const props = defineProps<{
    taskList: TaskSelect[]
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

function moveUp(id: string) {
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

function moveDown(id: string) {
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

const firstIndex = computed(() => {
    const indexList = taskListSorted.value.map((task) => task.index)
    return Math.min(...indexList, 0)
})
const lastIndex = computed(() => {
    const indexList = taskListSorted.value.map((task) => task.index)
    return Math.max(...indexList, 0)
})
</script>

<template>
    <ul
        v-auto-animate="{ duration: 100, easing: 'ease-out' }"
        class="flex flex-col gap-5"
    >
        <!-- TODO Task should be a primitive so I can put as="li" -->
        <Task
            v-for="task in taskListSorted"
            :key="task.id"
            :task="task"
            :is-first="task.index === firstIndex"
            :is-last="task.index === lastIndex"
            @remove="deleteItem"
            @move-down="moveDown"
            @move-up="moveUp"
            @change-status="changeStatus"
        />
    </ul>
</template>
