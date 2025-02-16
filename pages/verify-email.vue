<script lang="ts" setup>
const route = useRoute()
const token = route.query.token as string

const message = ref('')

if (!token) {
    message.value = 'Invalid verification link.'
    navigateTo('/auth')
} else {
    const { error } = await useFetch(`/api/auth/verify`, {
        method: 'POST',
        body: { token: token },
    })

    if (error.value) {
        message.value = error.value.statusMessage || 'An error occurred.'
    } else {
        message.value = 'Email verified successfully! Redirecting...'
        navigateTo('/')
    }
}
</script>

<template>
    <div>
        <h1>Email Verification</h1>
        <p>{{ message }}</p>
    </div>
</template>
