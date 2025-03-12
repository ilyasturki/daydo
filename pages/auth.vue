<script setup lang="ts">
import { SignInSchema } from '~/shared/valibot/user-schema'

const { loggedIn, user, session } = useUserSession()

const state = ref<AuthState>(AuthState.Email)
const userId = ref<string | undefined>(undefined)

function handleEmailForm(newState: AuthState, id: string) {
    state.value = newState
    userId.value = id
}
async function handleTokenSubmit(token: number) {
    if (!userId.value) {
        logger.error(
            'Cannot verify email. Issue with sending verification token',
        )
        return
    }

    const { hasPassword } = await $fetch(`/api/users/verify`, {
        method: 'POST',
        body: { token, id: userId.value },
        onResponseError({ response }) {
            logger.error('Unknown error', response)
        },
    })
    state.value = hasPassword ? AuthState.SignIn : AuthState.CreatePassword
}
async function handleSignInSubmit(values: SignInData) {
    await $fetch(`/api/auth/sign-in-password`, {
        method: 'POST',
        body: values,
    })
    logger.debug('sign in successful')
}
async function handleCreatePasswordSubmit(values: SignInData) {
    await $fetch(`/api/auth/sign-up-password`, {
        method: 'POST',
        body: values,
    })
    logger.debug('password created')
}
</script>

<template>
    <p>loggedIn '{{ loggedIn }}'</p>
    <p>user '{{ user }}'</p>
    <p>session '{{ session }}'</p>

    <template v-if="state === AuthState.Email">
        <EmailForm @submit="handleEmailForm" />
    </template>
    <div v-else-if="state === AuthState.Verification">
        <UiPinInput @complete="handleTokenSubmit" />
    </div>
    <div v-else-if="state === AuthState.SignIn">
        <h1>Sign In</h1>
        <UiForm
            :schema="SignInSchema"
            submit-label="Authenticate"
            @submit="handleSignInSubmit"
        />
    </div>
    <div v-else-if="state === AuthState.CreatePassword">
        <h1>Create Password</h1>
        <UiForm
            :schema="SignInSchema"
            submit-label="Create Password"
            @submit="handleCreatePasswordSubmit"
        />
    </div>
</template>
