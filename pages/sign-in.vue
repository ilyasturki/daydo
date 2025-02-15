<script lang="ts" setup>
definePageMeta({
    redirectIfAuth: true,
})

const email = ref('')
const password = ref('')

const signIn = async () => {
    const data = await $fetch('/api/auth/sign-in', {
        method: 'POST',
        body: { email: email.value, password: password.value },
    })
    console.log('creating', data)
    navigateTo('/')
}
</script>
<template>
    <a href="/">Home</a>

    <h1>Sign In</h1>
    <form @submit.prevent="signIn">
        <input
            type="email"
            v-model="email"
            placeholder="Email"
        />
        <input
            type="password"
            v-model="password"
            placeholder="Password"
        />
        <button type="submit">Sign In</button>
    </form>
</template>
