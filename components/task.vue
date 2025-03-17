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
    <li class="task-component">
        <!-- <p>#{{ props.task.index }}</p> -->
        <!-- <p>{{ props.task.date }}</p> -->
        <div class="task-component-top flex">
            <UiInputText
                :model-value="props.task.title || ''"
                placeholder="Title"
                size="sm"
                @update:model-value="updateTitle"
            />
            <UiButton
                icon="base-icon:chevron-down"
                icon-size="1.8em"
                size="icon-sm"
                @click="emit('moveDown', props.task.id)"
            />
            <UiButton
                icon="base-icon:chevron-up"
                icon-size="1.8em"
                size="icon-sm"
                @click="emit('moveUp', props.task.id)"
            />
            <UiButton
                icon="base-icon:close-circle"
                icon-size="1.5em"
                size="icon-sm"
                @click="emit('delete', props.task.id)"
            />
        </div>
        <UiInputText
            :model-value="props.task.description || ''"
            placeholder="Description"
            size="sm"
            class="task-component-bottom"
            @update:model-value="updateDescription"
        />
    </li>
</template>

<style scoped>
.task-component {
    .task-component-top > *,
    .task-component-bottom {
        @apply relative;
    }

    .task-component-bottom {
        @apply border-t-0;
    }
}
</style>
