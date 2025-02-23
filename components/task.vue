<script lang="ts" setup>
import type { Task } from '@/server/db/types'

const props = defineProps<{
    task: Task
}>()

const { updateTask, deleteTask } = useTasksStore()

function updateTitle(title: string) {
    updateTask(props.task.id, { title })
}

function updateDescription(description: string) {
    updateTask(props.task.id, { description })
}
</script>

<template>
    <li>
        <UiInput
            placeholder="Title"
            :model-value="props.task.title"
            @update:model-value="updateTitle"
        />
        <UiInput
            placeholder="Description"
            v-model="props.task.description"
            @update:model-value="updateDescription"
        />
        <p>{{ props.task.date }}</p>
        <button @click="deleteTask(props.task.id)">Delete</button>
    </li>
</template>
