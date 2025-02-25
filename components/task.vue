<script lang="ts" setup>
import type { SelectTask } from '@/server/db/types'

const props = defineProps<{
    task: SelectTask
}>()
const emit = defineEmits<{
    delete: [id: string]
}>()

const { updateTask } = useTasksStore()

function updateTitle(title: string) {
    updateTask(props.task.id, { title })
}

function updateDescription(description: string) {
    updateTask(props.task.id, { description })
}
</script>

<template>
    <li>
        <p>#{{ props.task.index }}</p>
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
        <button @click="emit('delete', props.task.id)">Delete</button>
    </li>
</template>
