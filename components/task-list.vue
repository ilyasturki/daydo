<script lang="ts" setup>
import { generateKeyBetween } from 'fractional-indexing'

const props = defineProps<{
    taskList: TaskSelect[]
}>()
const emit = defineEmits<{
    updateTask: [id: string, task: TaskUpdate]
    remove: [id: string]
    changeStatus: [id: string, status: TaskStatus]
}>()

function moveUp(id: string) {
    const list = props.taskList

    const pos = list.findIndex((t) => t.id === id)
    if (pos === -1) {
        logger.error('Task not found', id)
        return
    }

    const above = list[pos - 1]?.sortKey ?? undefined
    const aboveEven = list[pos - 2]?.sortKey ?? undefined

    emit('updateTask', id, {
        sortKey: generateKeyBetween(aboveEven, above),
    })
}

function moveDown(id: string) {
    const list = props.taskList

    const pos = list.findIndex((t) => t.id === id)
    if (pos === -1) {
        logger.error('Task not found', id)
        return
    }

    const below = list[pos + 1]?.sortKey ?? undefined
    const belowEven = list[pos + 2]?.sortKey ?? undefined

    emit('updateTask', id, {
        sortKey: generateKeyBetween(below, belowEven),
    })
}

function changeStatus(id: string, status: TaskStatus) {
    emit('changeStatus', id, status)
}

const firstTask = computed(() => {
    return props.taskList.at(0)
})
const lastTask = computed(() => {
    return props.taskList.at(-1)
})
</script>

<template>
    <ul
        v-auto-animate="{ duration: 100, easing: 'ease-out' }"
        class="flex flex-col gap-5"
    >
        <!-- TODO Task should be a primitive so I can put as="li" -->
        <Task
            v-for="task in props.taskList"
            :key="task.id"
            :model-value="task"
            :is-first="
                firstTask === undefined ? true : task.id === firstTask.id
            "
            :is-last="lastTask === undefined ? true : task.id === lastTask.id"
            @update:model-value="emit('updateTask', task.id, $event)"
            @remove="emit('remove', task.id)"
            @move-down="moveDown"
            @move-up="moveUp"
            @change-status="changeStatus"
        />
    </ul>
</template>
