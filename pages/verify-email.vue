<script lang="ts" setup>
const route = useRoute()
const token = route.query.token

useHead({ title: 'Email Verification' })

// const { status, error } = useFetch(`/api/auth/verify`, {
//     method: 'POST',
//     body: { token: token },
//     lazy: true,
//     // Cookies are not set in the server : https://github.com/nuxt/nuxt/issues/28404
//     // May be fixed in the future with nuxt 4
//     server: false,
// })

// const message = computed(() => {
//     if (status.value === 'pending') return 'Verifying email...'
//     if (status.value === 'idle') return 'Waiting for email verification...'

//     return error.value ?
//             error.value.statusMessage
//                 || 'An error occurred while checking the email.'
//         :   'Email verified successfully! Redirecting...'
// })

const message = ref('Verifying email...')

onMounted(() => {
    $fetch(`/api/auth/verify`, {
        method: 'POST',
        body: { token: token },
        onResponse({ response }) {
            message.value =
                response.statusText
                || 'Email verified successfully! Redirecting...'
        },
        onResponseError({ response }) {
            message.value =
                response.statusText
                || 'An error occurred while checking the email.'
        },
    }).catch(() => {})
})
</script>

<template>
    <div>
        <h1>Email Verification</h1>
        <p>Message : '{{ message }}'</p>
        <a href="/">Home</a>
    </div>
</template>
