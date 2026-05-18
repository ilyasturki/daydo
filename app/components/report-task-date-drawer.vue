<script setup lang="ts">
import { Temporal } from 'temporal-polyfill'

import type { TaskSelect } from '~~/shared/types/database/task'
import type { DateStatus } from '~/components/task-list-header.vue'
import { logger } from '~~/shared/utils/logger'
import CalendarStatusIndicator from '~/components/calendar-status-indicator.vue'
import Calendar from '~/components/ui/calendar/calendar.vue'
import DrawerClose from '~/components/ui/drawer/drawer-close.vue'
import Drawer from '~/components/ui/drawer/drawer.vue'

const isOpen = defineModel<boolean>('open')
const props = defineProps<{
    task: TaskSelect
    dateStatusMap: Map<string, DateStatus>
    nestedDrawer?: boolean
}>()
const emit = defineEmits<{
    close: []
    reportDate: [id: string, date: Temporal.PlainDate]
}>()

const temporalDate = computed(() => Temporal.PlainDate.from(props.task.date))
const initialDate = Temporal.PlainDate.from(props.task.date)

function applyNewDate(newDate: Temporal.PlainDate | undefined) {
    if (newDate === undefined) {
        logger.warn('New date is undefined')
        return
    }

    emit('reportDate', props.task.id, newDate)
}
function cancel() {
    if (initialDate.equals(temporalDate.value)) {
        // No need to update
        emit('close')
        return
    }

    emit('reportDate', props.task.id, initialDate)
}
</script>

<template>
    <Drawer
        v-model:open="isOpen"
        title="Report date"
        :description="`Current task date: ${props.task.date}`"
        :is-description-hidden="true"
        :remove-trigger="true"
        :nested="props.nestedDrawer"
        body-class="max-w-2xl px-3 py-5"
        :class="props.nestedDrawer ? 'z-100' : ''"
        :overlay-class="props.nestedDrawer ? 'z-80' : ''"
        @close="emit('close')"
    >
        <template #title>
            <span class="truncate">
                Report date
                <template v-if="props.task.title">
                    of
                    <code
                        class="rounded-xs border-1 border-dashed border-gray-600 bg-white px-1 dark:border-gray-400 dark:bg-black"
                    >
                        {{ props.task.title }}
                    </code>
                </template>
            </span>
        </template>

        <Calendar
            :model-value="temporalDate"
            :prevent-deselect="true"
            class="self-center"
            @update:model-value="applyNewDate"
        >
            <template #cell="{ plainDateStr }">
                <CalendarStatusIndicator
                    :date-status-map="dateStatusMap"
                    :plain-date-str="plainDateStr"
                />
            </template>
        </Calendar>

        <div class="flex justify-end gap-2">
            <DrawerClose
                icon="cancel"
                icon-position="end"
                size="sm"
                @click="cancel"
            >
                Cancel
            </DrawerClose>
            <DrawerClose
                intent="primary"
                icon="check"
                size="sm"
                icon-position="end"
            >
                Save
            </DrawerClose>
        </div>
    </Drawer>
</template>
