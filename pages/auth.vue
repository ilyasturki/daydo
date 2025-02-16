<script lang="ts" setup>
definePageMeta({
    redirectToHomeIfAuth: true,
})

const email = ref('')

const auth = async () => {
    const data = await $fetch('/api/auth/auth', {
        method: 'POST',
        body: { email: email.value },
    })
    log('creating', data)
    // navigateTo('/')
}
</script>
<template>
    <a href="/">Home</a>

    <h1>Authentification</h1>
    <form @submit.prevent="auth">
        <input
            type="email"
            v-model="email"
            placeholder="Email"
        />
        <button type="submit">Sign In</button>
    </form>
</template>
