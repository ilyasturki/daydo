<script lang="ts" setup>
import { UiDropdownMenu } from '#components'
import type { DropdownMenuItem } from './ui/dropdown-menu.vue'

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
    changeStatus: [id: string, status: TaskStatus]
}>()

const { updateTask } = useTasksStore()

async function updateTitle(title: string) {
    await updateTask(props.task.id, { title })
}

async function updateDescription(description: string) {
    await updateTask(props.task.id, { description })
}

async function snoozeToTomorrow() {
    const temporalDate = Temporal.PlainDate.from(props.task.date)
    const newDate = temporalDate.add({ days: 1 }).toString()
    await updateTask(props.task.id, { date: newDate, index: 0 })
}

const isChecked = computed(() => props.task.status === 'completed')
function updateStatus(value: boolean) {
    emit('changeStatus', props.task.id, value ? 'completed' : 'pending')
}

const taskMenuItems: DropdownMenuItem[] = [
    {
        value: 'snooze',
        label: '+1 day',
        icon: 'mdi:clock-time-five-outline',
        select: snoozeToTomorrow,
    },
    {
        value: 'delete',
        label: 'Delete',
        icon: 'trash',
        select: () => {
            emit('remove', props.task.id)
        },
    },
]
</script>

<template>
    <li>
        <p>#{{ props.task.sortKey }}</p>
        <!-- <p>created: {{ createdAtFormatted }}</p> -->
        <!-- <p>updated: {{ updatedAtFormatted }}</p> -->
        <!-- <p>Is First ? {{ props.isFirst }}</p> -->
        <!-- <p>Is Last ? {{ props.isLast }}</p> -->
        <!-- <p>{{ props.task.date }}</p> -->
        <div
            class="flex *:relative *:rounded-b-none *:border-b-0 *:not-first:rounded-s-none *:not-last:rounded-e-none *:not-last:border-e-0"
        >
            <UiCheckbox
                :model-value="isChecked"
                size="sm"
                name="task-is-done"
                @update:model-value="updateStatus"
            />
            <UiInputText
                :model-value="props.task.title || ''"
                name="task-title"
                placeholder="Title"
                size="sm"
                @update:model-value="updateTitle"
            />
            <UiTooltip content="Move Up">
                <UiButton
                    v-if="!props.isFirst"
                    icon="chevron-up"
                    icon-size="1.8em"
                    aria-label="Move up"
                    size="sm"
                    :is-squared="true"
                    :class="{ 'min-w-16': props.isLast }"
                    @click="emit('moveUp', props.task.id)"
                />
            </UiTooltip>
            <UiTooltip content="Move Down">
                <UiButton
                    v-if="!props.isLast"
                    icon="chevron-down"
                    icon-size="1.8em"
                    aria-label="Move down"
                    size="sm"
                    :is-squared="true"
                    :class="{ 'min-w-16': props.isFirst }"
                    @click="emit('moveDown', props.task.id)"
                />
            </UiTooltip>
            <UiDropdownMenu
                size="sm"
                :trigger="{
                    icon: 'mdi:dots-vertical',
                    iconSize: '1.7em',
                    isSquared: true,
                }"
                :items="taskMenuItems"
            />
        </div>
        <UiInputText
            :model-value="props.task.description || ''"
            name="task-description"
            placeholder="Description"
            size="sm"
            class="relative rounded-t-none"
            @update:model-value="updateDescription"
        />
    </li>
</template>
