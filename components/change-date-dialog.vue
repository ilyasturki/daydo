<script setup lang="ts">
import type { Temporal } from 'temporal-polyfill'

const isOpen = defineModel<boolean>('open')
const date = defineModel<Temporal.PlainDate>('date', { required: true })

function onChangeDate(newDate: Temporal.PlainDate | undefined) {
    if (newDate === undefined) {
        logger.warn('New date is undefined, cannot update date model.')
        return
    }
    date.value = newDate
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
    >
        <UiCalendar
            :model-value="date"
            :prevent-deselect="true"
            @update:model-value="onChangeDate"
        />

        <div class="flex justify-end gap-2">
            <UiDialogClose
                icon="cancel"
                icon-position="end"
                size="sm"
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
