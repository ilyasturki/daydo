<script lang="ts" setup>
const emit = defineEmits<{
    submit: [state: AuthState, userId: string]
}>()

const { globalError, objectError, handleSubmit, handleApiError } =
    useForm<AuthData>(onSubmit)

async function onSubmit(values: AuthData) {
    // <' '> because of https://github.com/nuxt/nuxt/issues/26171#issuecomment-2505999741
    const { user } = await $fetch(`/api/users/${<' '>values.email}`, {
        onResponseError({ response }) {
            handleApiError(response._data)
        },
    })

    if (user && user.isEmailVerified && !!user.hashedPassword) {
        emit('submit', AuthState.SignIn, user.id)
        return
    }

    const result = await $fetch('/api/auth/send-verification-token', {
        method: 'POST',
        body: values,
        onResponseError({ response }) {
            handleApiError(response._data)
        },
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
            :global-error="globalError"
            :errors="objectError"
            :fake-password-input="true"
            :initial-values="{ email: 'yassoilyas0@gmail.com' }"
            @submit="handleSubmit"
        />
    </div>
</template>
