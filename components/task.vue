<script lang="ts" setup>
type TaskProps = {
    task: TaskSelect
    isFirst?: boolean
    isLast?: boolean
}

const props = withDefaults(defineProps<TaskProps>(), {
    isFirst: false,
    isLast: false,
})
const emit = defineEmits<{
    remove: [id: string]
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

const isChecked = computed(() => props.task.status === 'completed')
async function onCheck() {
    await updateTask(props.task.id, {
        status: 'completed',
    })
}
async function onUncheck() {
    await updateTask(props.task.id, {
        status: 'pending',
    })
}
</script>

<template>
    <li class="task-component">
        <!-- <p>#{{ props.task.index }}</p> -->
        <!-- <p>{{ props.task.date }}</p> -->
        <div class="task-component-top flex">
            <UiCheckbox
                :model-value="isChecked"
                size="sm"
                name="task-is-done"
                @check="onCheck"
                @uncheck="onUncheck"
            />
            <UiInputText
                :model-value="props.task.title || ''"
                name="task-title"
                placeholder="Title"
                size="sm"
                @update:model-value="updateTitle"
            />
            <UiButton
                icon="base-icon:chevron-down"
                icon-size="1.8em"
                size="icon-sm"
                :disabled="props.isLast"
                @click="emit('moveDown', props.task.id)"
            />
            <UiButton
                icon="base-icon:chevron-up"
                icon-size="1.8em"
                size="sm"
                :disabled="props.isFirst"
                @click="emit('moveUp', props.task.id)"
            />
            <UiButton
                icon="base-icon:close-circle"
                icon-size="1.5em"
                size="icon-sm"
                @click="emit('remove', props.task.id)"
            />
        </div>
        <UiInputText
            :model-value="props.task.description || ''"
            name="task-description"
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

    .task-component-top > * {
        @apply rounded-b-none border-b-0 not-first:rounded-s-none not-first:border-l-0 not-last:rounded-e-none;
    }

    .task-component-bottom {
        @apply rounded-t-none;
    }
}
</style>
