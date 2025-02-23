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
        class="flex flex-col gap-3 rounded border-1 border-gray-700 bg-gray-900 p-3 shadow sm:w-md lg:w-lg xl:w-xl"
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
            <li
                v-for="task in taskList"
                :key="task.id"
            >
                <UiInput
                    v-model="task.title"
                    placeholder="Title"
                />
                <UiInput
                    v-model="task.description"
                    placeholder="Title"
                />
                <p>{{ task.date }}</p>
                <button @click="emit('delete', task.id)">Delete</button>
            </li>
        </ul>
    </div>
</template>
