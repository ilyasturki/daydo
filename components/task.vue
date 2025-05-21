<script lang="ts" setup>
import type { DropdownMenuItem } from './ui/dropdown-menu.vue'

type TaskProps = {
    isFirst?: boolean
    isLast?: boolean
}

const task = defineModel<TaskSelect>({ required: true })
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

function snoozeToTomorrow() {
    const temporalDate = Temporal.PlainDate.from(task.value.date)
    const newDate = temporalDate.add({ days: 1 }).toString()
    task.value.date = newDate
    // task.value.sortKey
}

const isChecked = computed({
    get: () => task.value.status === 'completed',
    set: (value) => {
        const status = value ? 'completed' : 'pending'
        emit('changeStatus', task.value.id, status)
    },
})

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
            emit('remove', task.value.id)
        },
    },
]
</script>

<template>
    <li>
        <p>#{{ task.sortKey }}</p>
        <!-- <p>created: {{ createdAtFormatted }}</p> -->
        <!-- <p>updated: {{ updatedAtFormatted }}</p> -->
        <!-- <p>Is First ? {{ props.isFirst }}</p> -->
        <!-- <p>Is Last ? {{ props.isLast }}</p> -->
        <!-- <p>{{ props.task.date }}</p> -->
        <div
            class="flex *:relative *:rounded-b-none *:border-b-0 *:not-first:rounded-s-none *:not-last:rounded-e-none *:not-last:border-e-0"
        >
            <UiCheckbox
                v-model="isChecked"
                size="sm"
                name="task-is-done"
            />
            <UiInputText
                v-model="task.title"
                name="task-title"
                placeholder="Title"
                size="sm"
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
                    @click="emit('moveUp', task.id)"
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
                    @click="emit('moveDown', task.id)"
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
            v-model="task.description"
            name="task-description"
            placeholder="Description"
            size="sm"
            class="relative rounded-t-none"
        />
    </li>
</template>
