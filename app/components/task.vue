<script lang="ts" setup>
import { Temporal } from 'temporal-polyfill'

import type { TaskSelect, TaskUpdate } from '~~/shared/types/database/task'
import type { ButtonVariantProps } from '~/components/ui/button/button-variants'
import type { DropdownMenuItem } from '~/components/ui/dropdown-menu.vue'
import type { InputVariantProps } from '~/components/ui/input/input-variants'
import type { FocusedTaskContext } from '~/utils/inject'
import AlertDialog from '~/components/ui/alert-dialog.vue'
import Button from '~/components/ui/button/button.vue'
import Checkbox from '~/components/ui/checkbox.vue'
import DropdownMenu from '~/components/ui/dropdown-menu.vue'
import Input from '~/components/ui/input/input.vue'
import Textarea from '~/components/ui/textarea.vue'
import Tooltip from '~/components/ui/tooltip.vue'
import { focusedTask } from '~/utils/inject'
import { injectTasksRootContext } from './day-task-view.vue'

export type TaskIntent = ButtonVariantProps['intent']
    & InputVariantProps['intent']
interface TaskProps {
    task: TaskSelect
    isFirst?: boolean
    isLast?: boolean
    disableMove?: boolean
    intent?: TaskIntent
}

const props = withDefaults(defineProps<TaskProps>(), {
    intent: 'solid',
})
const emit = defineEmits<{
    remove: []
    update: [task: TaskUpdate]
    changeDate: [date: Temporal.PlainDate]
    moveDown: []
    moveUp: []
    openChangeDateDialog: []
}>()
defineSlots<{ extra: [] }>()

const { isShrinked } = injectTasksRootContext()

const showDeleteDialog = ref(false)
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

const taskMoveMenuItems: DropdownMenuItem[] = [
    {
        value: 'moveToTomorrow',
        label: 'To Tomorrow',
        icon: 'clock',
        select: () => {
            const temporalDate = Temporal.PlainDate.from(props.task.date)
            const newDate = temporalDate.add({ days: 1 })
            emit('changeDate', newDate)
        },
    },
    {
        value: 'changeDate',
        label: 'Move To...',
        icon: 'calendar',
        select: () => {
            emit('openChangeDateDialog')
        },
    },
]
const baseTaskMenuItems: DropdownMenuItem[] = [
    {
        value: 'delete',
        label: 'Delete',
        icon: 'trash',
        select: () => {
            showDeleteDialog.value = true
        },
    },
]

const taskMenuItems = computed<DropdownMenuItem[]>(() =>
    props.disableMove ?
        [...baseTaskMenuItems]
    :   [...taskMoveMenuItems, ...baseTaskMenuItems],
)

const titleInput = useTemplateRef('title-input')

const { taskId, clearFocus } = inject<FocusedTaskContext>(focusedTask, {
    taskId: ref<string | undefined>(undefined),
    // eslint-disable-next-line ts/no-empty-function
    clearFocus: () => {},
})

watchEffect(() => {
    if (taskId.value !== props.task.id) {
        return
    }
    nextTick(() => {
        titleInput.value?.focus()
        clearFocus()
    })
})
</script>

<template>
    <li>
        <!-- <p>#{{ task.sortKey }}</p> -->
        <!-- <p>created: {{ props.task.createdAt }}</p> -->
        <!-- <p>updated: {{ props.task.updatedAt }}</p> -->
        <!-- <p>Is First ? {{ props.isFirst }}</p> -->
        <!-- <p>Is Last ? {{ props.isLast }}</p> -->
        <!-- <p>{{ props.task.date }}</p> -->
        <div class="group flex">
            <Tooltip
                :content="isChecked ? 'Mark as incomplete' : 'Mark as done'"
            >
                <Checkbox
                    v-model="isChecked"
                    :intent="props.intent"
                    name="task-is-done"
                    size="sm"
                    :is-grouped="true"
                    :aria-label="
                        isChecked ?
                            'Mark task as incomplete'
                        :   'Mark task as done'
                    "
                />
            </Tooltip>
            <Input
                ref="title-input"
                :model-value="props.task.title ?? undefined"
                name="task-title"
                placeholder="What needs to be done?"
                :intent="props.intent"
                size="sm"
                :is-grouped="true"
                class="w-full"
                @update:model-value="(title) => emit('update', { title })"
            />
            <Tooltip
                v-if="!props.disableMove"
                content="Move Up"
            >
                <Button
                    v-if="!props.isFirst"
                    :intent="props.intent"
                    icon="chevron-up"
                    icon-size="1.8em"
                    aria-label="Move up"
                    size="sm"
                    :is-squared="true"
                    :is-grouped="true"
                    :class="props.isLast ? 'min-w-16' : undefined"
                    @click="() => emit('moveUp')"
                />
            </Tooltip>
            <Tooltip
                v-if="!props.disableMove"
                content="Move Down"
            >
                <Button
                    v-if="!props.isLast"
                    :intent="props.intent"
                    icon="chevron-down"
                    icon-size="1.8em"
                    aria-label="Move down"
                    size="sm"
                    :is-squared="true"
                    :is-grouped="true"
                    :class="props.isFirst ? 'min-w-16' : undefined"
                    @click="() => emit('moveDown')"
                />
            </Tooltip>
            <DropdownMenu
                size="sm"
                :trigger="{
                    intent: props.intent,
                    // icon: 'menu',
                    icon: 'dots-vertical',
                    iconSize: '1.7em',
                    isSquared: true,
                    isGrouped: true,
                    'aria-label': 'Task options menu',
                }"
                :items="taskMenuItems"
                :intent="props.intent"
                :menu-class="isShrinked ? 'origin-top scale-80' : ''"
            />
        </div>
        <div class="group flex">
            <Textarea
                :model-value="props.task.description ?? undefined"
                name="task-description"
                placeholder="Add details, notes, or context..."
                :rows="1"
                :max-rows="8"
                :spellcheck="false"
                :intent="props.intent"
                size="sm"
                :is-grouped="true"
                :auto-resize="true"
                aria-label="Task description"
                class="grow"
                @update:model-value="
                    (description) =>
                        emit('update', {
                            description,
                        })
                "
            />
        </div>

        <slot name="extra" />

        <AlertDialog
            v-model:open="showDeleteDialog"
            title="Delete Task"
            description="Are you sure you want to delete this task? This action cannot be undone."
            confirm-text="Delete"
            cancel-text="Cancel"
            variant="destructive"
            @confirm="() => handleDeleteConfirm()"
            @cancel="() => handleDeleteCancel()"
        />
    </li>
</template>
