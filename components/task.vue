<script lang="ts" setup>
import { Temporal } from 'temporal-polyfill'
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
    remove: []
    update: [task: TaskUpdateClient]
    changeDate: [date: Temporal.PlainDate]
    moveDown: []
    moveUp: []
}>()

function changeDateToTomorrow() {
    const temporalDate = Temporal.PlainDate.from(props.task.date)
    const newDate = temporalDate.add({ days: 1 })
    emit('changeDate', newDate)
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
        value: 'changeDate',
        label: '+1 day',
        icon: 'mdi:clock-time-five-outline',
        select: changeDateToTomorrow,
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
        <!-- <p>#{{ task.sortKey }}</p> -->
        <!-- <UiDebug :data="task" /> -->
        <!-- <p>created: {{ createdAtFormatted }}</p> -->
        <!-- <p>updated: {{ updatedAtFormatted }}</p> -->
        <!-- <p>Is First ? {{ props.isFirst }}</p> -->
        <!-- <p>Is Last ? {{ props.isLast }}</p> -->
        <!-- <p>{{ props.task.date }}</p> -->
        <div class="group flex">
            <UiCheckbox
                v-model="isChecked"
                name="task-is-done"
                size="sm"
                :is-grouped="true"
            />
            <UiInputText
                :model-value="props.task.title"
                name="task-title"
                placeholder="Title"
                size="sm"
                :is-grouped="true"
                class="w-full"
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
                    :is-grouped="true"
                    :outer-class="props.isLast ? 'min-w-16' : undefined"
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
                    :is-grouped="true"
                    :outer-class="props.isFirst ? 'min-w-16' : undefined"
                    @click="emit('moveDown')"
                />
            </UiTooltip>
            <UiDropdownMenu
                size="sm"
                :trigger="{
                    icon: 'mdi:dots-vertical',
                    iconSize: '1.7em',
                    isSquared: true,
                    isGrouped: true,
                }"
                :items="taskMenuItems"
            />
        </div>
        <div class="group flex">
            <UiTextarea
                :model-value="props.task.description"
                name="task-description"
                placeholder="Description"
                :rows="1"
                :max-rows="8"
                size="sm"
                :is-grouped="true"
                :auto-resize="true"
                class="grow"
                @update:model-value="
                    emit('update', {
                        description: $event,
                    })
                "
            />
        </div>
    </li>
</template>
