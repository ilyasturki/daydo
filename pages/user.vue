<script lang="ts" setup>
definePageMeta({
    middleware: 'auth',
})

async function signOut() {
    await $fetch('/api/auth/sign-out', {
        method: 'POST',
    })
    await navigateTo('/auth')
}
</script>

<template>
    <div>
        <UiButton
            label="Sign Out"
            @click="signOut"
        />
    </div>
</template>
