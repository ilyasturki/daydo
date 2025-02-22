<script lang="ts" setup>
import { Temporal } from 'temporal-polyfill'

async function signOut() {
    await $fetch('/api/auth/sign-out', { method: 'POST' })
    navigateTo('/auth')
}

const currentDate = ref(Temporal.Now.plainDateISO())
function previous() {
    currentDate.value = currentDate.value.subtract({ days: 1 })
}
function next() {
    currentDate.value = currentDate.value.add({ days: 1 })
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
    <main>
        <UiButton
            icon="tabler:caret-left-filled"
            @click="previous"
        />
        <UiButton
            icon="tabler:caret-right-filled"
            @click="next"
        />
        <UiButton
            icon="tabler:caret-right-filled"
            link="/auth"
        />
        <TaskList
            class="border"
            :date="currentDate"
            :taskList="taskList"
            @delete="deleteTask"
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
