<script lang="ts" setup>
const emit = defineEmits<{
    submit: []
}>()

async function handleSubmit(values: SignInData) {
    await $fetch(`/api/auth/sign-in-password`, {
        method: 'POST',
        body: values,
    })
    emit('submit')
}
</script>

<template>
    <div>
        <h1>Sign In</h1>
        <UiForm
            :schema="SignInSchema"
            submit-label="Authenticate"
            @submit="handleSubmit"
        />
    </div>
</template>
