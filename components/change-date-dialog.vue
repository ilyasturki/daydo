<script setup lang="ts">
import { Temporal } from 'temporal-polyfill'

const isOpen = defineModel<boolean>('open')
const props = defineProps<{
    date: string
    taskTitle: string
}>()
const temporalDate = computed(() => Temporal.PlainDate.from(props.date))
const initialDate = temporalDate.value

const emit = defineEmits<{
    'update-date': [date: Temporal.PlainDate]
    close: []
}>()
function onUpdateDate(newDate: Temporal.PlainDate | undefined) {
    if (newDate === undefined) {
        logger.warn('New date is undefined')
        return
    }

    emit('update-date', newDate)
}
function cancel() {
    if (initialDate.equals(temporalDate.value)) {
        // No need to update
        emit('close')
        return
    }

    emit('update-date', initialDate)
}
</script>

<template>
    <UiDialog
        v-model:open="isOpen"
        :description="`Current date: ${date}`"
        :show-description="false"
        :disable-trigger="true"
        :close-button="false"
        position="bottom"
        @close="emit('close')"
    >
        <template #title>
            <span class="truncate">
                Change date
                <template v-if="taskTitle">
                    of
                    <code
                        class="rounded-xs border-1 border-dashed border-gray-600 bg-white px-1 dark:border-gray-400 dark:bg-black"
                    >
                        {{ taskTitle }}
                    </code>
                </template>
            </span>
        </template>

        <UiCalendar
            :model-value="temporalDate"
            :prevent-deselect="true"
            class="self-center"
            @update:model-value="onUpdateDate"
        />

        <div class="flex justify-end gap-2">
            <UiDialogClose
                icon="cancel"
                icon-position="end"
                size="sm"
                @click="cancel"
            >
                Cancel
            </UiDialogClose>
            <UiDialogClose
                intent="primary"
                icon="check"
                size="sm"
                icon-position="end"
            >
                Save
            </UiDialogClose>
        </div>
    </UiDialog>
</template>
