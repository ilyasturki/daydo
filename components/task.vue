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
    openChangeDateDialog: []
}>()

const showDeleteDialog = ref(false)

function changeDate(newDate: Temporal.PlainDate) {
    emit('changeDate', newDate)
}
function changeDateToTomorrow() {
    const temporalDate = Temporal.PlainDate.from(props.task.date)
    const newDate = temporalDate.add({ days: 1 })
    changeDate(newDate)
}

function handleDeleteConfirm() {
    emit('remove')
    showDeleteDialog.value = false
}

function handleDeleteCancel() {
    showDeleteDialog.value = false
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
        value: 'moveToTomorrow',
        label: '+1 day',
        icon: 'mdi:clock-time-five-outline',
        select: changeDateToTomorrow,
    },
    {
        value: 'changeDate',
        label: 'Change day',
        icon: 'calendar',
        select: () => {
            emit('openChangeDateDialog')
        },
    },
    {
        value: 'delete',
        label: 'Delete',
        icon: 'trash',
        select: () => {
            showDeleteDialog.value = true
        },
    },
]
</script>

<template>
    <li>
        <!-- <p>#{{ task.sortKey }}</p> -->
        <!-- <UiDebug :data="task" /> -->
        <!-- <p>created: {{ props.task.createdAt }}</p> -->
        <!-- <p>updated: {{ props.task.updatedAt }}</p> -->
        <!-- <p>Is First ? {{ props.isFirst }}</p> -->
        <!-- <p>Is Last ? {{ props.isLast }}</p> -->
        <!-- <p>{{ props.task.date }}</p> -->
        <div class="group flex">
            <UiTooltip
                :content="isChecked ? 'Mark as incomplete' : 'Mark as done'"
            >
                <UiCheckbox
                    v-model="isChecked"
                    name="task-is-done"
                    size="sm"
                    :is-grouped="true"
                />
            </UiTooltip>
            <UiInputText
                :model-value="props.task.title"
                name="task-title"
                placeholder="What needs to be done?"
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
                    icon: 'dots-vertical',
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
                placeholder="Add details, notes, or context..."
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

        <!-- <ChangeDateDialog
            v-model:open="isDialogOpen"
            :date="Temporal.PlainDate.from(props.task.date)"
            @update:date="changeDate"
        >
        </ChangeDateDialog> -->

        <UiAlertDialog
            v-model:open="showDeleteDialog"
            title="Delete Task"
            description="Are you sure you want to delete this task? This action cannot be undone."
            confirm-text="Delete"
            cancel-text="Cancel"
            variant="destructive"
            @confirm="handleDeleteConfirm"
            @cancel="handleDeleteCancel"
        />
    </li>
</template>
