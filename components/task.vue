<script lang="ts" setup>
import type { DropdownMenuItem } from './ui/dropdown-menu.vue'

type TaskProps = {
    task: TaskSelect
    isFirst?: boolean
    isLast?: boolean
}

// const task = defineModel<TaskSelect>({ required: true, type: Object })
const props = withDefaults(defineProps<TaskProps>(), {
    isFirst: false,
    isLast: false,
})
const emit = defineEmits<{
    update: [task: TaskUpdate]
    changeStatus: [status: TaskStatus]
    moveDown: []
    moveUp: []
    remove: []
}>()

function snoozeToTomorrow() {
    // const temporalDate = Temporal.PlainDate.from(task.value.date)
    // const newDate = temporalDate.add({ days: 1 }).toString()
    // task.value.date = newDate
    // task.value.index = 0
    // task.value.sortKey
}

const isChecked = computed({
    get: () => props.task.status === 'completed',
    set: (value) => {
        const status = value ? 'completed' : 'pending'
        emit('update', { status })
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
            emit('remove')
        },
    },
]
</script>

<template>
    <li>
        <p>#{{ task.sortKey }}</p>
        <!-- <UiDebug :data="task" /> -->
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
                :model-value="props.task.title"
                name="task-title"
                placeholder="Title"
                size="sm"
                @update:model-value="
                    emit('update', {
                        title: $event,
                    })
                "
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
                    @click="emit('moveUp')"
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
                    @click="emit('moveDown')"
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
            :model-value="props.task.description"
            name="task-description"
            placeholder="Description"
            size="sm"
            class="relative rounded-t-none"
            @update:model-value="
                emit('update', {
                    description: $event,
                })
            "
        />
    </li>
</template>
