<script setup lang="ts">
import { Temporal } from 'temporal-polyfill'

const isOpen = defineModel<boolean>('open')
const props = defineProps<{
    date: string
}>()
const temporalDate = computed(() => Temporal.PlainDate.from(props.date))
const initialDate = Temporal.PlainDate.from(props.date)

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
    logger.info('Cancel date change')
    emit('update-date', initialDate)
}
</script>

<template>
    <UiDialog
        v-model:open="isOpen"
        title="Change date"
        :description="`Current date: ${date}`"
        :show-description="false"
        :disable-trigger="true"
        :close-button="false"
        position="bottom"
        @close="emit('close')"
    >
        <UiCalendar
            :model-value="temporalDate"
            :prevent-deselect="true"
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
                icon="check"
                size="sm"
                icon-position="end"
            >
                Save
            </UiDialogClose>
        </div>
    </UiDialog>
</template>
