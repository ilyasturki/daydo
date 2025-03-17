<script lang="ts" setup>
const props = defineProps<{
    task: TaskSelect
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
        <UiInputText
            placeholder="Title"
            :model-value="props.task.title || ''"
            @update:model-value="updateTitle"
        />
        <UiInputText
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
            icon="base-icon:chevron-down"
            icon-size="1.8em"
            @click="emit('moveDown', props.task.id)"
        />
        <UiButton
            icon="base-icon:chevron-up"
            icon-size="1.8em"
            @click="emit('moveUp', props.task.id)"
        />
    </li>
</template>
