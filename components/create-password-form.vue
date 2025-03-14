<script lang="ts" setup>
const emit = defineEmits<{
    submit: []
}>()

const { errors, handleSubmit, handleApiError } = useForm<SignUpData>(onSubmit)
const { user } = useUserSession()

const { fetch: refresh } = useUserSession()

async function onSubmit(values: SignUpData) {
    if (user.value === null) {
        errors.value.global = 'User not logged in'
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

    await refresh()

    logger.info('Password successfully created')
    emit('submit')

    await navigateTo('/')
}
</script>

<template>
    <div>
        <h1>Create Password</h1>
        <UiForm
            :schema="SignUpSchemaClient"
            submit-label="Create Password"
            :errors="errors"
            @submit="handleSubmit"
        />

        <UiButton link="/">Skip Creating Password</UiButton>
    </div>
</template>
