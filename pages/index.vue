<script lang="ts" setup>
// const { data } = await useFetch('/api/users', {
//     method: 'POST',
//     body: { email: 'test@example.com', password: '123456' },
// })
// console.log('data', data.value)

const { data } = await useFetch('/api/users')
console.log('data', data.value)
</script>

<template>
    <h1>TITLE</h1>
    <div>{{ data }}</div>
</template>
