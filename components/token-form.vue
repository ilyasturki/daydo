<script lang="ts" setup>
const props = defineProps<{
    userId: string | undefined
}>()

const emit = defineEmits<{
    submit: [state: AuthState]
}>()

const errorMessage = ref<string | undefined>(undefined)
function resetError() {
    errorMessage.value = undefined
}

async function handleSubmit(token: string) {
    resetError()

    if (props.userId === undefined) {
        errorMessage.value =
            'Cannot verify email. Issue with sending verification token'
        return
    }

    let hasPassword = undefined
    try {
        const result = await $fetch(`/api/users/verify`, {
            method: 'POST',
            body: { token, id: props.userId },
            onResponseError({ response }) {
                errorMessage.value =
                    response._data.message || 'An unknown error occurred.'
            },
        })
        hasPassword = result.hasPassword
    } catch {
        return
    }

    const state = hasPassword ? AuthState.SignIn : AuthState.CreatePassword
    emit('submit', state)
}
</script>

<template>
    <div>
        <h1>Authentication</h1>
        <UiPinInput
            @update="resetError"
            @complete="handleSubmit"
        />
        <UiText
            v-if="errorMessage"
            variant="caption"
            class="text-red-500"
        >
            {{ errorMessage }}
        </UiText>
    </div>
</template>
