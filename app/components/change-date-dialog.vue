<script setup lang="ts">
import { Temporal } from 'temporal-polyfill'

import { logger } from '~~/shared/utils/logger'
import Calendar from '~/components/ui/calendar/calendar.vue'
import DialogClose from '~/components/ui/dialog/dialog-close.vue'
import Dialog from '~/components/ui/dialog/dialog.vue'

const isOpen = defineModel<boolean>('open')
const props = defineProps<{
    date: string
    taskTitle: string
}>()
const emit = defineEmits<{
    updateDate: [date: Temporal.PlainDate]
    close: []
}>()
const temporalDate = computed(() => Temporal.PlainDate.from(props.date))
const initialDate = Temporal.PlainDate.from(props.date)

function onUpdateDate(newDate: Temporal.PlainDate | undefined) {
    if (newDate === undefined) {
        logger.warn('New date is undefined')
        return
    }

    emit('updateDate', newDate)
}
function cancel() {
    if (initialDate.equals(temporalDate.value)) {
        // No need to update
        emit('close')
        return
    }

    emit('updateDate', initialDate)
}
</script>

<template>
    <Dialog
        v-model:open="isOpen"
        title="Change date"
        :description="`Current date: ${date}`"
        position="bottom"
        :is-description-hidden="true"
        :disable-trigger="true"
        :disable-close-button="true"
        inner-class="max-w-2xl"
        @close="() => emit('close')"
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

        <Calendar
            :model-value="temporalDate"
            :prevent-deselect="true"
            class="self-center"
            @update:model-value="(date) => onUpdateDate(date)"
        />

        <div class="flex justify-end gap-2">
            <DialogClose
                icon="cancel"
                icon-position="end"
                size="sm"
                @click="() => cancel()"
            >
                Cancel
            </DialogClose>
            <DialogClose
                intent="primary"
                icon="check"
                size="sm"
                icon-position="end"
            >
                Save
            </DialogClose>
        </div>
    </Dialog>
</template>
