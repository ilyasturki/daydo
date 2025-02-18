<script lang="ts" setup>
import { Temporal } from 'temporal-polyfill'

const usersTable = {
    list: async () => {
        const data = await $fetch('/api/users')
        return data
    },
}

const users = await usersTable.list()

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
</script>

<template>
    <h1>List of Users</h1>
    <div>{{ users }}</div>

    <h1 class="text-3xl font-bold underline">Hello world!</h1>

    <button @click="signOut">Disconnect</button>

    <p>Current date: {{ currentDate }}</p>
    <p>Formated date: {{ formatedDate }}</p>

    <button @click="previous">Previous</button>
    <button @click="next">Next</button>

    <div>
        <button>Add Task</button>
    </div>
</template>
