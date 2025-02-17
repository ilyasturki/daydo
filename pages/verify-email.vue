<script lang="ts" setup>
const route = useRoute()
const token = route.query.token

const { error } = await useFetch(`/api/auth/verify`, {
    method: 'POST',
    body: { token: token },
    // Cookies are not set in the server : https://github.com/nuxt/nuxt/issues/28404
    // May be fixed in the future with nuxt 4
    server: false,
})

const message =
    error.value ?
        error.value.message || 'An error occurred while checking the email.'
    :   'Email verified successfully! Redirecting...'
</script>

<template>
    <div>
        <h1>Email Verification</h1>
        <p>Message : '{{ message }}'</p>
        <a href="/">Home</a>
    </div>
</template>
