<script setup lang="ts">
import type { DateStatus } from '~/components/task-list-header.vue'

const props = defineProps<{
    dateStatusMap: Map<string, DateStatus>
    plainDateStr: string
}>()

const status = computed(() => {
    return props.dateStatusMap.get(props.plainDateStr)
})
</script>

<template>
    <template v-if="status">
        <span
            :class="
                cn('absolute bottom-[5px] h-[2px] w-6', {
                    'bg-pending-shadow': status === 'pending',
                    'bg-completed-shadow': status === 'completed',
                    'bg-destructive-border': status === 'overdue',
                    'bottom-[6px] bg-pending-shadow':
                        status === 'pending-completed',
                })
            "
        />
        <span
            v-if="status === 'pending-completed'"
            class="absolute bottom-[3px] h-[2px] w-6 bg-completed-shadow"
        />
    </template>
    <span v-else></span>
</template>
