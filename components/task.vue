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

async function updateTitle(title: string) {
    await updateTask(props.task.id, { title })
}

async function updateDescription(description: string) {
    await updateTask(props.task.id, { description })
}
</script>

<template>
    <li>
        <p>#{{ props.task.index }}</p>
        <UiInput
            placeholder="Title"
            :model-value="props.task.title || ''"
            @update:model-value="updateTitle"
        />
        <UiInput
            placeholder="Description"
            :model-value="props.task.description || ''"
            @update:model-value="updateDescription"
        />
        <p>{{ props.task.date }}</p>
        <UiButton
            label="Delete"
            @click="emit('delete', props.task.id)"
        />
        <UiButton
            label="Move Down"
            @click="emit('moveDown', props.task.id)"
        />
        <UiButton
            label="Move Up"
            @click="emit('moveUp', props.task.id)"
        />
    </li>
</template>
