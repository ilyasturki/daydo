<script lang="ts" setup>
import { Temporal } from 'temporal-polyfill'
import { tasks } from '../server/db/schema'
import type { InferInsertModel, InferSelectModel } from 'drizzle-orm'

async function signOut() {
    const data = await $fetch('/api/auth/sign-out', { method: 'POST' })
    log('signing out', data)
    navigateTo('/auth')
}

const currentDate = ref(Temporal.Now.plainDateISO())
const formatedDate = computed(() => {
    return currentDate.value.toLocaleString(navigator?.language || 'en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    })
})
function previous() {
    currentDate.value = currentDate.value.subtract({ days: 1 })
}
function next() {
    currentDate.value = currentDate.value.add({ days: 1 })
}

type Task = Omit<InferSelectModel<typeof tasks>, 'userId'>
const taskList = ref<Task[]>([])
const { data: fetchedTasks } = await useFetch(`/api/tasks`)
taskList.value = fetchedTasks.value ?? []

const { data: streamedTasksStr, close } = useEventSource('/api/tasks/stream')
// Fix for firefox. Otherwise, firefox shows an error message when the page is refreshed
useEventListener('beforeunload', () => {
    close()
})

const streamedTasks = computed(() => {
    return streamedTasksStr.value ? JSON.parse(streamedTasksStr.value) : []
})
watch(streamedTasks, (newTasks) => {
    console.log('Tasks updated', newTasks)
    taskList.value = newTasks
})

async function addTask() {
    const task = {
        id: crypto.randomUUID(),
        title: 'New Task',
        description: 'Description of the new task',
        date: currentDate.value.toString(),
    }
    taskList.value.push({
        ...task,
        createdAt: Temporal.Now.instant().epochSeconds,
    })
    $fetch('/api/tasks', {
        method: 'POST',
        body: task,
        async onResponse({ response }) {
            // Check if response is successful
            if (response.ok && response._data.success) {
                log('task added')
                return
            }

            console.error('Error adding task :', response.statusText)
            taskList.value = taskList.value.filter((t) => t.id !== task.id)
        },
    }).catch(() => {})
}
async function deleteTask(id: string) {
    const taskToDelete = taskList.value.find((t) => t.id === id)
    if (!taskToDelete) {
        console.error('Task not found for deletion')
        return
    }
    taskList.value = taskList.value.filter((t) => t.id !== id)

    await $fetch(`/api/tasks/${id}`, {
        // Must use as any until it's resolved https://github.com/nuxt/nuxt/issues/19077
        method: 'DELETE' as any,
        async onResponse({ response }) {
            // Check if response is successful
            if (response.ok && response._data.success) {
                log('task deleted')
                return
            }

            console.error('Error deleting task :', response.statusText)
            taskList.value.push(taskToDelete)
        },
    })
}
</script>

<template>
    <h1 class="text-3xl font-bold underline">Hello world!</h1>

    <button @click="signOut">Disconnect</button>

    <p>Current date: {{ currentDate }}</p>
    <p>Formated date: {{ formatedDate }}</p>

    <button @click="previous">Previous</button>
    <button @click="next">Next</button>

    <div>
        <button @click="addTask">Add Task</button>
    </div>
    <h1 class="text-3xl font-bold underline">Task List</h1>
    <div
        v-for="task in taskList"
        :key="task.id"
    >
        <h2>Title :: {{ task.title }}</h2>
        <p>Description :: {{ task.description }}</p>
        <p>Date :: {{ task.date }}</p>
        <button @click="deleteTask(task.id)">Delete</button>
    </div>
</template>
