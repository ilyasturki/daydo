<script lang="ts" setup>
import type { SelectTask } from '@/server/db/types'

const props = defineProps<{
    task: SelectTask
}>()
const emit = defineEmits<{
    delete: [id: string]
    moveDown: [id: string]
    moveUp: [id: string]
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
            :model-value="props.task.description"
            @update:model-value="updateDescription"
        />
        <p>{{ props.task.date }}</p>
        <UiButton
            @click="emit('delete', props.task.id)"
            label="Delete"
        />
        <UiButton
            @click="emit('moveDown', props.task.id)"
            label="Move Down"
        />
        <UiButton
            @click="emit('moveUp', props.task.id)"
            label="Move Up"
        />
    </li>
</template>
