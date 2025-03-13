<script lang="ts" setup>
import { AuthSchema } from '~/shared/valibot/user-schema'

const emit = defineEmits<{
    submit: [state: AuthState, userId: string]
}>()

async function handleSubmit(values: AuthData) {
    // https://github.com/nuxt/nuxt/issues/26171#issuecomment-2505999741
    const { user } = await $fetch(`/api/users/${<' '>values.email}`)

    if (user && user.isEmailVerified) {
        const state =
            !!user.hashedPassword ? AuthState.SignIn : AuthState.CreatePassword
        emit('submit', state, user.id)
        return
    }

    const result = await $fetch('/api/auth/send-verification-token', {
        method: 'POST',
        body: values,
    })
    emit('submit', AuthState.Verification, result.userId)
}
</script>

<template>
    <div>
        <h1>Authentication</h1>
        <UiForm
            :schema="AuthSchema"
            submit-label="Authenticate"
            :fake-password-input="true"
            @submit="handleSubmit"
        />
        <!-- :default-values="{ email: 'yassoilyas0@gmail.com' }" -->
    </div>
</template>
