<script setup lang="ts">
import { AuthSchema, SignInSchema } from '~/shared/valibot/user-schema'

const { loggedIn, user, session } = useUserSession()

enum AuthState {
    Email,
    Verification,
    SignIn,
    CreatePassword,
}

const state = ref<AuthState>(AuthState.Email)
const userId = ref<string | undefined>(undefined)

async function handleEmailSubmit(values: AuthData) {
    // https://github.com/nuxt/nuxt/issues/26171#issuecomment-2505999741
    const { user } = await $fetch(`/api/users/${<' '>values.email}`)

    if (user && user.isEmailVerified) {
        userId.value = user.id
        state.value = AuthState.SignIn
        return
    }

    state.value = AuthState.Verification
    const result = await $fetch('/api/auth/send-verification-token', {
        method: 'POST',
        body: values,
    })
    userId.value = result.userId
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

    <div v-if="state === AuthState.Email">
        <h1>Authentication</h1>
        <UiForm
            :schema="AuthSchema"
            submit-label="Authenticate"
            @submit="handleEmailSubmit"
        />
    </div>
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
