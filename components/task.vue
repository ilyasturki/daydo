<script lang="ts" setup>
import type { Task } from '@/server/db/types'

const props = defineProps<{
    task: Task
}>()
const emit = defineEmits<{
    delete: [id: string]
}>()
</script>

<template>
    <li>
        <UiInput
            v-model="task.title"
            placeholder="Title"
        />
        <UiInput
            v-model="task.description"
            placeholder="Title"
        />
        <p>{{ task.date }}</p>
        <button @click="emit('delete', task.id)">Delete</button>
    </li>
</template>
