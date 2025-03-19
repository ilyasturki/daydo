<script lang="ts" setup>
const props = defineProps<{
    taskList: TaskSelect[]
}>()

const { taskList } = toRefs(props)
const {
    itemsSorted: taskListSorted,
    deleteItem,
    reorderItems,
} = useTaskListOrder(taskList)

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
</script>

<template>
    <ul
        v-auto-animate
        class="flex flex-col gap-5"
    >
        <Task
            v-for="task in taskListSorted"
            :key="task.id"
            :task="task"
            :is-first="task.index === 0"
            :is-last="task.index === taskList.length - 1"
            @remove="deleteItem"
            @move-down="moveDown"
            @move-up="moveUp"
        />
    </ul>
</template>
