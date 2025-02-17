<script lang="ts" setup>
const route = useRoute()
const token = route.query.token

const message = ref('')

if (!token) {
    message.value = 'Verification token is missing.'
} else {
    const { error } = await useFetch(`/api/auth/verify`, {
        method: 'POST',
        body: { token: token },
    })

    if (error.value) {
        message.value =
            error.value.statusMessage
            || 'An error occurred while checking the email.'
    } else {
        message.value = 'Email verified successfully! Redirecting...'
    }
}

console.log('message', message.value)
</script>

<template>
    <div>
        <h1>Email Verification</h1>
        <p>{{ message }}</p>
        <a href="/">Home</a>
    </div>
</template>
