<script lang="ts" setup>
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
</script>

<template>
    <div>
        <a href="/sign-up">Sign Up</a>
    </div>
    <div>
        <a href="/sign-in">Sign In</a>
    </div>
    <div>
        <a href="/auth">Authentification</a>
    </div>

    <h1>List of Users</h1>
    <div>{{ users }}</div>

    <h1>Current User</h1>

    <h1 class="text-3xl font-bold underline">Hello world!</h1>

    <button @click="signOut">Disconnect</button>
</template>
