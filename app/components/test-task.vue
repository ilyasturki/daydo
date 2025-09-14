<script setup lang="ts">
import type { TaskSelect } from '~~/shared/types/database/task'
import { logger } from '~~/shared/utils/logger'
import Checkbox from '~/components/ui/checkbox.vue'
import Input from '~/components/ui/input/input.vue'

const props = defineProps<{
    task: TaskSelect
}>()

const isChecked = computed({
    get: () => props.task.status === 'completed',
    set: (value) => {
        // Just for testing - no actual update
        logger.log('Checkbox changed:', value)
    },
})
</script>

<template>
    <li class="m-2 border p-4">
        <div class="group flex gap-2">
            <Checkbox
                v-model="isChecked"
                name="task-is-done"
                size="sm"
                :is-grouped="true"
            />
            <Input
                :model-value="task.title ?? ''"
                name="task-title"
                placeholder="What needs to be done?"
                size="sm"
                :is-grouped="true"
                class="w-full"
            />
        </div>
    </li>
</template>
