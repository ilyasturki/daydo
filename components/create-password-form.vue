<script lang="ts" setup>
import { flatten } from 'valibot'

const emit = defineEmits<{
    submit: []
}>()

const globalError = ref<string | undefined>(undefined)
const objectError = ref<Record<string, string> | undefined>(undefined)
function resetError() {
    globalError.value = undefined
    objectError.value = undefined
}

function simplifyErrors<
    T extends Record<string, [string, ...string[]] | undefined>,
>(errors: T): Record<keyof T, string> {
    const result = {} as Record<keyof T, string>
    for (const key in errors) {
        result[key] = errors[key] ? errors[key][0] : ''
    }
    return result
}

const { user } = useUserSession()

async function handleSubmit(values: SignInData) {
    resetError()

    if (user.value === undefined) {
        globalError.value = 'User not logged in'
        return
    }

    try {
        await $fetch(`/api/auth/sign-up-password`, {
            method: 'POST',
            body: {
                id: user.value?.id,
                password: values.password,
            },
            onResponseError({ response }) {
                const flatErrors = flatten(response._data.data.issues)
                logger.debug('flatErrors', flatErrors.nested)

                const errorMessage = response._data.message

                if (flatErrors.nested === undefined) {
                    globalError.value = errorMessage
                    return
                }

                objectError.value = simplifyErrors(flatErrors.nested)

                logger.debug('objectError.value', objectError.value)
                const isSameError = Object.values(objectError.value).some(
                    (value) => value === errorMessage,
                )

                logger.debug('isSameError', isSameError)
                if (isSameError) {
                    globalError.value = errorMessage
                }
            },
        })
        logger.debug('password created')
        emit('submit')
    } catch {
        logger.error('error creating password')
        return
    }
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
