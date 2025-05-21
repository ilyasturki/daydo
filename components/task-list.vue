<script lang="ts" setup>
import { generateKeyBetween } from 'fractional-indexing'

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
    updateTask,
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

    const above = sorted[pos - 1]?.sortKey ?? undefined
    const aboveEven = sorted[pos - 2]?.sortKey ?? undefined

    updateTask(id, {
        sortKey: generateKeyBetween(aboveEven, above),
    })
}

function moveDown(id: string) {
    const sorted = taskListSorted.value

    const pos = sorted.findIndex((t) => t.id === id)
    if (pos === -1) {
        logger.error('Task not found', id)
        return
    }

    const below = sorted[pos + 1]?.sortKey ?? undefined
    const belowEven = sorted[pos + 2]?.sortKey ?? undefined

    updateTask(id, {
        sortKey: generateKeyBetween(below, belowEven),
    })
}

function changeStatus(id: string, status: TaskStatus) {
    emit('changeStatus', id, status)
}

const firstTask = computed(() => {
    return taskListSorted.value.at(0)
})
const lastTask = computed(() => {
    return taskListSorted.value.at(-1)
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
            :is-first="
                firstTask === undefined ? true : task.id === firstTask.id
            "
            :is-last="lastTask === undefined ? true : task.id === lastTask.id"
            @remove="deleteItem"
            @move-down="moveDown"
            @move-up="moveUp"
            @change-status="changeStatus"
        />
    </ul>
</template>
