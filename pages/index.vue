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
console.log('users list', users)

const { data, close } = useEventSource('/api/users/stream')
// Fix for firefox. Otherwise, firefox shows an error message when the page is refreshed
window.addEventListener('beforeunload', () => {
    close()
})
</script>

<template>
    <h1>Users List</h1>
    <div>{{ users }}</div>
    <div>data: {{ data }}</div>
</template>
