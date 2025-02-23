<script lang="ts" setup>
import { Temporal } from 'temporal-polyfill'
import type { Task } from '@/server/db/types'

const props = defineProps<{
    taskList: Task[]
    date: Temporal.PlainDate
}>()
const emit = defineEmits<{
    delete: [id: string]
    previousDate: []
    nextDate: []
}>()

const formatedDate = computed(() => {
    return props.date.toLocaleString(navigator?.language || 'en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    })
})
</script>

<template>
    <div
        class="flex flex-col gap-3 rounded border-1 border-gray-700 bg-gray-900 p-3 sm:w-md lg:w-lg xl:w-xl"
    >
        <header class="flex items-center justify-center gap-4">
            <UiButton
                icon="tabler:caret-left-filled"
                variant="secondary"
                v-tooltip="`Previous day`"
                @click="emit('previousDate')"
            />
            <UiText
                as="h2"
                variant="subheading"
                class="w-[12rem] text-center"
                >{{ formatedDate }}
            </UiText>
            <UiButton
                icon="tabler:caret-right-filled"
                variant="secondary"
                v-tooltip="`Next day`"
                @click="emit('nextDate')"
            />
        </header>
        <ul>
            <Task
                v-for="task in taskList"
                :key="task.id"
                :task="task"
                @delete="emit('delete', task.id)"
            />
        </ul>
    </div>
</template>
