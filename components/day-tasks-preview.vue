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

function goToDay() {
    emit('toDay', props.date)
}
</script>

<template>
    <TaskListContainer
        :date="props.date"
        :task-list="taskList"
        :is-preview="false"
        class="m-5 hidden origin-top scale-80 sm:flex"
        @to-current-day="goToDay"
    />
</template>
