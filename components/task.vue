<script lang="ts" setup>
import type { Task } from '@/server/db/types'

const props = defineProps<{
    task: Task
}>()

const { deleteTask } = useTasksStore()
</script>

<template>
    <li>
        <UiInput
            v-model="props.task.title"
            placeholder="Title"
        />
        <UiInput
            v-model="props.task.description"
            placeholder="Description"
        />
        <p>{{ props.task.date }}</p>
        <button @click="deleteTask(props.task.id)">Delete</button>
    </li>
</template>
