<script lang="ts" setup>
import { Temporal } from 'temporal-polyfill'

async function signOut() {
    await $fetch('/api/auth/sign-out', { method: 'POST' })
    navigateTo('/auth')
}

const currentDate = ref(Temporal.Now.plainDateISO())
const fullFormatedDate = computed(() => {
    return currentDate.value.toLocaleString(navigator?.language || 'en-US', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    })
})
function previous() {
    currentDate.value = currentDate.value.subtract({ days: 1 })
}
function next() {
    currentDate.value = currentDate.value.add({ days: 1 })
}
function resetDate() {
    currentDate.value = Temporal.Now.plainDateISO()
}

const { taskList, addTask, deleteTask } = await useTasks()
function add() {
    addTask({
        id: crypto.randomUUID(),
        title: 'Task 1',
        description: 'Description 1',
        date: currentDate.value.toString(),
    })
}
</script>

<template>
    <main class="flex flex-col items-center gap-4">
        <UiButton
            label="Today"
            variant="secondary"
            v-tooltip="fullFormatedDate"
            @click="resetDate"
        />
        <TaskList
            :date="currentDate"
            :taskList="taskList"
            @delete="deleteTask"
            @previousDate="previous"
            @nextDate="next"
        />
    </main>
    <!-- <h1 class="text-3xl font-bold underline">Hello world!</h1>

    <button @click="signOut">Disconnect</button>

    <p>Current date: {{ currentDate }}</p>
    <p>Formated date: {{ formatedDate }}</p>

    
    <div>
        <button @click="add">Add Task</button>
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
</div> -->
</template>
