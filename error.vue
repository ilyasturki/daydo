<script setup lang="ts">
const error = useError()
const { loggedIn } = useUserSession()

onMounted(() => {
    if (error.value?.statusCode === 404) {
        if (loggedIn.value) {
            navigateTo(TASKS_URL, { replace: true })
        } else {
            navigateTo(AUTH_URL, { replace: true })
        }
    }
})
</script>

<template>
    <div></div>
</template>
