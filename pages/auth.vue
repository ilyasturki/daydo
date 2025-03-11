<script setup lang="ts">
import { EmailObjectSchema } from '~/shared/valibot/user-schema'
import type { InferInput } from 'valibot'
type AuthData = InferInput<typeof EmailObjectSchema>

const { loggedIn, user, session } = useUserSession()

async function sendVerificationToken(values: AuthData) {
    await $fetch('/api/auth/send-verification-token', {
        method: 'POST',
        body: values,
    })
}
</script>

<template>
    <p>loggedIn '{{ loggedIn }}'</p>
    <p>user '{{ user }}'</p>
    <p>session '{{ session }}'</p>

    <h1>Authentication</h1>
    <UiForm
        :schema="EmailObjectSchema"
        submit-label="Authenticate"
        @submit="sendVerificationToken"
    />

    <UiPinInput @complete="console.log" />
</template>
