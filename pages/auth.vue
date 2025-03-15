<script setup lang="ts">
// const { loggedIn, user, session } = useUserSession()

const state = ref<AuthState>(AuthState.Email)
const userId = ref<string | undefined>(undefined)

const userIdSession = useSessionStorage<string | undefined>('userId', undefined)

function handleEmailForm(newState: AuthState, id: string) {
    state.value = newState
    userId.value = id
    userIdSession.value = id
}
function updateState(newState: AuthState) {
    state.value = newState
}
</script>

<template>
    <!-- <p>loggedIn '{{ loggedIn }}'</p>
    <p>user '{{ user }}'</p>
    <p>session '{{ session }}'</p> -->

    <div class="mx-10 flex h-screen items-center justify-center">
        <UiFormCard>
            <EmailForm
                v-if="state === AuthState.Email"
                @submit="handleEmailForm"
            />
            <TokenForm
                v-if="state === AuthState.Verification"
                :user-id="userId"
                @submit="updateState"
            />
            <SignInForm
                v-else-if="state === AuthState.SignIn"
                :user-id="userId"
            />
            <CreatePasswordForm
                v-else-if="state === AuthState.CreatePassword"
            />
        </UiFormCard>
    </div>
</template>
