<script lang="ts" setup>
type TaskProps = {
    task: TaskSelect
    isPreview?: boolean
    isFirst?: boolean
    isLast?: boolean
}

const props = withDefaults(defineProps<TaskProps>(), {
    isPreview: false,
    isFirst: false,
    isLast: false,
})
const emit = defineEmits<{
    remove: [id: string]
    moveDown: [id: string]
    moveUp: [id: string]
    changeStatus: [id: string, status: TaskStatus]
}>()

const { updateTask } = useTasksStore()

async function updateTitle(title: string) {
    await updateTask(props.task.id, { title })
}

async function updateDescription(description: string) {
    await updateTask(props.task.id, { description })
}

const isChecked = computed(() => props.task.status === 'completed')
function updateStatus(value: boolean) {
    emit('changeStatus', props.task.id, value ? 'completed' : 'pending')
}
</script>

<template>
    <!-- TODO: remove the class task-component -->
    <li class="task-component">
        <!-- <p>#{{ props.task.index }}</p> -->
        <!-- <p>{{ props.task.date }}</p> -->
        <div
            class="flex *:relative *:rounded-b-none *:border-b-0 *:not-first:rounded-s-none *:not-last:rounded-e-none *:not-last:border-e-0"
        >
            <UiCheckbox
                :model-value="isChecked"
                :disabled="props.isPreview"
                size="sm"
                name="task-is-done"
                @update:model-value="updateStatus"
            />
            <UiInputText
                :model-value="props.task.title || ''"
                :disabled="props.isPreview"
                name="task-title"
                placeholder="Title"
                size="sm"
                @update:model-value="updateTitle"
            />
            <UiButton
                v-if="!props.isLast"
                :disabled="props.isPreview"
                icon="chevron-down"
                icon-size="1.8em"
                size="sm"
                :is-squared="true"
                :class="{ 'min-w-16': props.isFirst }"
                @click="emit('moveDown', props.task.id)"
            />
            <UiButton
                v-if="!props.isFirst"
                :disabled="props.isPreview"
                icon="chevron-up"
                icon-size="1.8em"
                size="sm"
                :is-squared="true"
                :class="{ 'min-w-16': props.isLast }"
                @click="emit('moveUp', props.task.id)"
            />
            <UiButton
                :disabled="props.isPreview"
                icon="close-circle"
                icon-size="1.5em"
                size="sm"
                :is-squared="true"
                @click="emit('remove', props.task.id)"
            />
        </div>
        <UiInputText
            :model-value="props.task.description || ''"
            :disabled="props.isPreview"
            name="task-description"
            placeholder="Description"
            size="sm"
            class="relative rounded-t-none"
            @update:model-value="updateDescription"
        />
    </li>
</template>
