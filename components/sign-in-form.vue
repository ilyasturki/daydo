<script lang="ts" setup>
const emit = defineEmits<{
    submit: []
}>()

const { globalError, objectError, handleSubmit, handleApiError } =
    useForm<SignInData>(onSubmit)
const userIdSession = useSessionStorage<string | undefined>('userId', undefined)

async function onSubmit(values: SignInData) {
    if (userIdSession.value === undefined) {
        globalError.value = 'No user to sign in'
        return
    }

    await $fetch(`/api/auth/sign-in-password`, {
        method: 'POST',
        body: {
            id: userIdSession.value,
            password: values.password,
        },
        onResponseError({ response }) {
            handleApiError(response._data)
        },
    })

    logger.info('User successfully signed in')
    emit('submit')
}
</script>

<template>
    <div>
        <h1>Sign In</h1>
        <UiForm
            :schema="SignInSchemaClient"
            submit-label="Authenticate"
            :global-error="globalError"
            :errors="objectError"
            @submit="handleSubmit"
        />
    </div>
</template>
