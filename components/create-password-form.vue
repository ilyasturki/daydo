<script lang="ts" setup>
const emit = defineEmits<{
    submit: []
}>()

const { globalError, objectError, handleSubmit, handleApiError } =
    useForm<SignInData>(onSubmit)
const { user } = useUserSession()

async function onSubmit(values: SignInData) {
    if (user.value === null) {
        globalError.value = 'User not logged in'
        return
    }

    await $fetch(`/api/auth/sign-up-password`, {
        method: 'POST',
        body: {
            id: user.value.id,
            password: values.password,
        },
        onResponseError({ response }) {
            handleApiError(response._data)
        },
    })

    logger.info('Password successfully created')
    emit('submit')
}
</script>

<template>
    <div>
        <h1>Create Password</h1>
        <UiForm
            :schema="SignUpSchemaClient"
            submit-label="Sign Up"
            :global-error="globalError"
            :errors="objectError"
            @submit="handleSubmit"
        />
    </div>
</template>
