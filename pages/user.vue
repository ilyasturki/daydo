<script lang="ts" setup>
definePageMeta({
    middleware: 'only-authenticated',
})

const { user, fetch: refresh, clear } = useUserSession()

useHead({
    title: `${user.value?.email}'s infos`,
})

async function signOut() {
    await $fetch('/api/auth/sign-out', {
        method: 'POST',
    })
    await clear()
    await refresh()

    logger.info('User successfully signed out')
    await navigateTo('/auth')
}
</script>

<template>
    <div>
        <UiButton @click="signOut">Sign Out</UiButton>
        <UiButton href="/">Home</UiButton>
    </div>
</template>
