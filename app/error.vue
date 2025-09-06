<script setup lang="ts">
const error = useError()
const { loggedIn } = useUserSession()
const NOT_FOUND_STATUS_CODE = 404

onMounted(() => {
    if (error.value?.statusCode === NOT_FOUND_STATUS_CODE) {
        if (loggedIn.value) {
            navigateTo(TASKS_URL, { replace: true })
        } else {
            navigateTo(AUTH_URL, { replace: true })
        }
    }
})
</script>

<template>
    <div>ERROR</div>
</template>
