<script lang="ts" setup>
const props = defineProps<{
    userId: string | undefined
}>()

const emit = defineEmits<{
    submit: [state: AuthState]
}>()

async function handleSubmit(token: number) {
    if (props.userId === undefined) {
        logger.error(
            'Cannot verify email. Issue with sending verification token',
        )
        return
    }

    const { hasPassword } = await $fetch(`/api/users/verify`, {
        method: 'POST',
        body: { token, id: props.userId },
        onResponseError({ response }) {
            logger.error('Unknown error', response)
        },
    })
    const state = hasPassword ? AuthState.SignIn : AuthState.CreatePassword
    emit('submit', state)
}
</script>

<template>
    <div>
        <h1>Authentication</h1>
        <UiPinInput @complete="handleSubmit" />
    </div>
</template>
