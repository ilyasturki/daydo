<script lang="ts" setup>
import { safeParse } from 'valibot'
import { EmailObjectSchema } from '~/shared/valibot/user-schema'

const email = ref('yassoilyas0@gmail.com')
const errorEmail = ref<string | undefined>(undefined)
function clearErrors() {
    errorEmail.value = undefined
}

const hasVerificationBeenSent = ref(false)

async function auth() {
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
    // If no error the verification has been sent
    hasVerificationBeenSent.value = true
}
</script>
<template>
    <a href="/">Home</a>

    <template v-if="!hasVerificationBeenSent">
        <h1>Authentication</h1>
        <form @submit.prevent="auth">
            <input
                v-model="email"
                type="email"
                placeholder="Email"
            />
            <p>{{ errorEmail }}</p>
            <button type="submit">Authentication</button>
        </form>
    </template>
    <template v-else>
        <h1>Verification email has been sent to {{ email }}.</h1>
        <p>You can close this page</p>
    </template>
</template>
