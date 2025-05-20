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
    const sorted = taskListSorted.value

    const pos = sorted.findIndex((t) => t.id === id)
    if (pos === -1) {
        logger.error('Task not found', id)
        return
    }

    if (sorted[pos].index === lastIndex.value) {
        logger.debug('Already at the bottom')
        return
    }

    const above = sorted[pos - 1]
    const aboveEven = sorted[pos - 2]

    let newIndex = above.index + 1
    if (aboveEven) {
        newIndex = (aboveEven.index + above.index) / 2
    }

    logger.debug('Move up newIndex', newIndex)

    reorderItems(id, newIndex)
}

function moveDown(id: string) {
    const sorted = taskListSorted.value

    const pos = sorted.findIndex((t) => t.id === id)
    if (pos === -1) {
        logger.error('Task not found', id)
        return
    }

    // logger.debug('Move down pos', pos)

    if (sorted[pos].index === firstIndex.value) {
        logger.debug('Already at the top')
        return
    }

    const below = sorted[pos + 1]
    const belowEven = sorted[pos + 2]

    // logger.debug('Move down below', below.index, belowEven?.index)

    let newIndex = below.index - 1
    if (belowEven) {
        newIndex = (belowEven.index + below.index) / 2
    }

    logger.debug('Move down newIndex', newIndex)

    reorderItems(id, newIndex)
}

function changeStatus(id: string, status: TaskStatus) {
    emit('changeStatus', id, status)
}

const firstIndex = computed(() => {
    const indexList = taskListSorted.value.map((task) => task.index)
    return Math.min(...indexList)
})
const lastIndex = computed(() => {
    const indexList = taskListSorted.value.map((task) => task.index)
    return Math.max(...indexList)
})
</script>

<template>
    <ul
        v-auto-animate="{ duration: 100, easing: 'ease-out' }"
        class="flex flex-col gap-5"
    >
        <!-- <p>first index ? {{ firstIndex }}</p> -->
        <!-- <p>last index ? {{ lastIndex }}</p> -->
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
