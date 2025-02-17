<script lang="ts" setup>
definePageMeta({
    redirectToHomeIfAuth: true,
})

import * as v from 'valibot'

const EmailSchema = v.pipe(
    v.string('Your email must be a string.'),
    v.nonEmpty('Please enter your email.'),
    v.email('The email address is badly formatted.'),
)

const email = ref('yassoilyas0@gmail.com')
const errorEmail = ref<string | undefined>(undefined)
function clearErrors() {
    errorEmail.value = undefined
}

const hasVerificationBeenSent = ref(false)

async function auth() {
    clearErrors()
    const result = v.safeParse(EmailSchema, email.value)
    if (!result.success) {
        errorEmail.value = result.issues[0].message
        return
    }

    await $fetch('/api/auth/auth', {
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
                type="email"
                v-model="email"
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
