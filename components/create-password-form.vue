<script lang="ts" setup>
const emit = defineEmits<{
    submit: []
}>()

async function handleSubmit(values: SignInData) {
    await $fetch(`/api/auth/sign-up-password`, {
        method: 'POST',
        body: values,
    })
    logger.debug('password created')
    emit('submit')
}
</script>

<template>
    <div>
        <h1>Create Password</h1>
        <UiForm
            :schema="SignInSchema"
            submit-label="Sign Up"
            @submit="handleSubmit"
        />
    </div>
</template>
