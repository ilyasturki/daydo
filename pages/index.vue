<script lang="ts" setup>
const usersTable = {
    create: async () => {
        const { data } = await useFetch('/api/users', {
            method: 'POST',
            body: { email: 'test@example.com', password: '123456' },
        })
        console.log('creating', data.value)
    },
    list: async () => {
        const { data } = await useFetch('/api/users')
        console.log('listing', data.value)
        return data.value
    },
}

const users = await usersTable.list()

const session = useCookie('session')
async function signOut() {
    const data = await $fetch('/api/auth/sign-out', { method: 'POST' })
    console.log('signing out', data)
    navigateTo('/sign-up')
}
</script>

<template>
    <div>
        <a href="/sign-up">Sign Up</a>
    </div>
    <div>
        <a href="/sign-in">Sign In</a>
    </div>

    <h1>List of Users</h1>
    <div>{{ users }}</div>

    <h1>Current User</h1>
    <div>{{ session }}</div>

    <button @click="signOut">Disconnect</button>
</template>
