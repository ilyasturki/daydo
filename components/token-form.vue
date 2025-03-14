<script lang="ts" setup>
const props = defineProps<{
    userId: string | undefined
}>()

const emit = defineEmits<{
    submit: [state: AuthState]
}>()

const { errors, handleSubmit, handleApiError, resetErrors } =
    useForm<string>(onSubmit)

const { fetch: refresh } = useUserSession()

async function onSubmit(token: string) {
    if (props.userId === undefined) {
        errors.value.global =
            'Cannot verify email. Issue with sending verification token'
        return
    }

    const { hasPassword } = await $fetch(`/api/users/verify`, {
        method: 'POST',
        body: { token, id: props.userId },
        onResponseError({ response }) {
            handleApiError(response._data)
        },
    })

    await refresh()

    const state = hasPassword ? AuthState.SignIn : AuthState.CreatePassword
    emit('submit', state)
}

const errorMessage = computed(() => {
    return errors.value.global || errors.value.fields.token
})
</script>

<template>
    <div>
        <h1>Authentication</h1>
        <UiPinInput
            @update="resetErrors"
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
