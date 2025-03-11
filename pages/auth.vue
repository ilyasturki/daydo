<script setup lang="ts">
import { safeParse } from 'valibot'
import { EmailObjectSchema } from '~/shared/valibot/user-schema'

const { loggedIn, user, session } = useUserSession()

const email = ref('yassoilyas0@gmail.com')
const errorEmail = ref<string | undefined>(undefined)
function clearErrors() {
    errorEmail.value = undefined
}

async function sendVerificationToken() {
    clearErrors()
    const result = safeParse(EmailObjectSchema, { email: email.value })
    if (!result.success) {
        errorEmail.value = result.issues[0].message
        return
    }

    await $fetch('/api/auth/send-verification-token', {
        method: 'POST',
        body: { email: email.value },
    })
}
</script>

<template>
    <p>loggedIn '{{ loggedIn }}'</p>
    <p>user '{{ user }}'</p>
    <p>session '{{ session }}'</p>

    <h1>Authentication</h1>
    <form @submit.prevent="sendVerificationToken">
        <UiInput
            v-model="email"
            type="email"
            placeholder="Email"
        />
        <p>{{ errorEmail }}</p>
        <UiButton
            type="submit"
            label="Authenticate"
        />
    </form>
</template>
