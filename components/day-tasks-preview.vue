<script lang="ts" setup>
import { Temporal } from '#imports'
import type { HTMLAttributes } from 'vue'

const props = defineProps<{
    taskList: TaskSelect[] | readonly TaskSelect[]
    date: Temporal.PlainDate
    class?: HTMLAttributes['class']
}>()
const emit = defineEmits<{
    toDay: [date: Temporal.PlainDate]
}>()
</script>

<template>
    <UiButton
        appearance="none"
        intent="none"
        size="none"
        :class="
            cn(
                'mt-8 hidden origin-top bg-gray-100 p-5 hover:blur-[2px] hover:brightness-95 sm:flex dark:bg-gray-900 dark:hover:brightness-80',
                props.class,
            )
        "
        @click="emit('toDay', props.date)"
    >
        <TaskListContainer
            :date="props.date"
            :task-list="taskList"
            :is-preview="true"
        />
    </UiButton>
</template>
