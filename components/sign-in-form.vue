<script lang="ts" setup>
const emit = defineEmits<{
    submit: []
}>()

const { errors, handleSubmit, handleApiError } = useForm<SignInData>(onSubmit)

const userIdSession = useSessionStorage<string | undefined>('userId', undefined)

const { fetch: refresh } = useUserSession()

async function onSubmit(values: SignInData) {
    if (userIdSession.value === undefined) {
        errors.value.global = 'No user to sign in'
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

    await refresh()

    logger.info('User successfully signed in')
    emit('submit')

    await navigateTo('/')
}
</script>

<template>
    <div>
        <h1>Sign In</h1>
        <UiForm
            :schema="SignInSchemaClient"
            submit-label="Authenticate"
            :errors="errors"
            @submit="handleSubmit"
        />
    </div>
</template>
