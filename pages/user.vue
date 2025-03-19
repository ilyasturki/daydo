<script lang="ts" setup>
definePageMeta({
    middleware: 'only-authenticated',
})

const { fetch: refresh, clear } = useUserSession()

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
        <UiButton
            label="Sign Out"
            @click="signOut"
        />
        <UiButton
            label="Home"
            link="/"
        />
    </div>
</template>
