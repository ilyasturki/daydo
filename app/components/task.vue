<script lang="ts" setup>
import { Temporal } from 'temporal-polyfill'

import type { TaskSelect, TaskUpdate } from '~~/shared/types/database/task'
import type { ButtonVariantProps } from '~/components/ui/button/button-variants'
import type { InputVariantProps } from '~/components/ui/input/input-variants'
import AlertDialog from '~/components/ui/alert-dialog.vue'
import Button from '~/components/ui/button/button.vue'
import Checkbox from '~/components/ui/checkbox.vue'
import DropdownMenu from '~/components/ui/dropdown-menu.vue'
import Input from '~/components/ui/input/input.vue'
import Textarea from '~/components/ui/textarea.vue'
import Tooltip from '~/components/ui/tooltip.vue'

export type TaskIntent = ButtonVariantProps['intent']
    & InputVariantProps['intent']
interface TaskProps {
    as: string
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
    moveDown: []
    moveUp: []
    openChangeDateDialog: []
}>()
defineSlots<{ extra: [] }>()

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

function reportToNextDate() {
    const temporalDate = Temporal.PlainDate.from(props.task.date)
    const newDate = temporalDate.add({ days: 1 })
    emit('update', { date: newDate.toString() })
}

const taskMenuItems = [
    {
        value: 'moveToTomorrow',
        label: 'Report To Next Day',
        icon: 'calendar',
        select: reportToNextDate,
    },
    {
        value: 'changeDate',
        label: 'Report to ...',
        icon: 'line-md:my-location',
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

const titleInput = useTemplateRef('title-input')
const descriptionTextarea = useTemplateRef('description-textarea')

const isDescriptionVisible = ref<boolean>(
    props.task.description !== null && props.task.description.trim() !== '',
)
async function toggleDescriptionVisibility() {
    isDescriptionVisible.value = !isDescriptionVisible.value

    if (isDescriptionVisible.value) {
        await nextTick()
        descriptionTextarea.value?.focus()
    }
}

function focusTitleInput() {
    titleInput.value?.focus()
}

async function focusDescriptionInput() {
    // If description is not visible, make it visible first
    if (!isDescriptionVisible.value) {
        isDescriptionVisible.value = true
        await nextTick()
    }
    descriptionTextarea.value?.focus()
}

async function focusField(field: 'title' | 'description') {
    if (field === 'title') {
        focusTitleInput()
    } else if (field === 'description') {
        await focusDescriptionInput()
    }
}

defineExpose({
    focusTitle: focusTitleInput,
    focusDescription: focusDescriptionInput,
    focusField,
})
</script>

<template>
    <component
        v-bind="$attrs"
        :is="props.as"
        class="flex items-center gap-2"
    >
        <Tooltip :content="isChecked ? 'Mark as incomplete' : 'Mark as done'">
            <Checkbox
                v-model="isChecked"
                :intent="props.intent"
                name="task-is-done"
                size="sm"
                class="-translate-0.5"
                :aria-label="
                    isChecked ? 'Mark task as incomplete' : 'Mark task as done'
                "
            />
        </Tooltip>

        <div class="w-full">
            <div class="group flex">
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
            </div>
            <div class="group flex">
                <Tooltip
                    :content="
                        isDescriptionVisible ? 'Hide description' : (
                            'Add description'
                        )
                    "
                >
                    <Button
                        :intent="props.intent"
                        :icon="
                            isDescriptionVisible ? 'hide-description' : (
                                'show-description'
                            )
                        "
                        :aria-label="
                            isDescriptionVisible ? 'Hide description' : (
                                'Add description'
                            )
                        "
                        size="sm"
                        icon-size="1.8em"
                        :is-squared="true"
                        :is-grouped="true"
                        :disabled="
                            isDescriptionVisible
                            && props.task.description !== ''
                        "
                        class="flex-1"
                        @click="toggleDescriptionVisibility"
                    />
                </Tooltip>
                <Tooltip
                    v-if="!props.disableMove && !props.isFirst"
                    content="Move Up"
                >
                    <Button
                        :intent="props.intent"
                        icon="chevron-up"
                        aria-label="Move up"
                        size="sm"
                        icon-size="1.8em"
                        :is-squared="true"
                        :is-grouped="true"
                        :class="props.isLast ? 'flex-2' : 'flex-1'"
                        @click="emit('moveUp')"
                    />
                </Tooltip>
                <Tooltip
                    v-if="!props.disableMove && !props.isLast"
                    content="Move Down"
                >
                    <Button
                        :intent="props.intent"
                        icon="chevron-down"
                        aria-label="Move down"
                        size="sm"
                        icon-size="1.8em"
                        :is-squared="true"
                        :is-grouped="true"
                        :class="props.isFirst ? 'flex-2' : 'flex-1'"
                        @click="emit('moveDown')"
                    />
                </Tooltip>
                <DropdownMenu
                    size="sm"
                    :trigger="{
                        intent: props.intent,
                        icon: 'dots-vertical',
                        iconSize: '1.7em',
                        isSquared: true,
                        isGrouped: true,
                        'aria-label': 'Task options menu',
                        class: 'flex-1',
                    }"
                    :items="taskMenuItems"
                    :intent="props.intent"
                />
            </div>
            <div
                v-if="isDescriptionVisible"
                class="group flex"
            >
                <Textarea
                    ref="description-textarea"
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
        </div>
    </component>

    <AlertDialog
        v-model:open="showDeleteDialog"
        title="Delete Task"
        description="Are you sure you want to delete this task? This action cannot be undone."
        confirm-text="Delete"
        cancel-text="Cancel"
        :remove-trigger="true"
        variant="destructive"
        @confirm="handleDeleteConfirm"
        @cancel="handleDeleteCancel"
    />
</template>
