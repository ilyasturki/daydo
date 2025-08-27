<script setup lang="ts">
definePageMeta({
    layout: 'form',
    middleware: 'exclude-authenticated',
})

useHead({ title: 'Authentication' })

const { errors, isLoading, handleSubmit, formFetch } =
    useForm<AuthData>(onSubmit)
const { email } = useFormSession()

async function onSubmit(values: AuthData) {
    // <' '> because of https://github.com/nuxt/nuxt/issues/26171#issuecomment-2505999741
    const { canSignIn } = await formFetch(`/api/users/${<' '>values.email}`)

    if (canSignIn) {
        email.value = values.email
        await navigateTo('/auth/sign-in-password')
        return
    }

    await formFetch('/api/auth/send-verification-token', {
        method: 'POST',
        body: values,
    })

    email.value = values.email
    await navigateTo('/auth/sign-in-token')
}
function onUpdateForm(values: AuthData) {
    email.value = values.email
}

const { loggedIn, openInPopup } = useUserSession()

async function signInWithGitHub() {
    openInPopup('/api/auth/github')
}
async function signInWithGoogle() {
    openInPopup('/api/auth/google')
}

// Used for redirecting after login with oauth.
// The oauth popup will close and the main window will be redirected to the tasks page.
watch(loggedIn, () => {
    if (loggedIn.value === true) {
        navigateTo(TASKS_URL)
    }
})
</script>

<template>
    <UiFormCard
        title="Welcome"
        subtitle="Enter your email"
        slot-class="flex flex-col gap-5"
    >
        <UiForm
            v-model:errors="errors"
            :schema="AuthSchema"
            submit-label="Continue"
            :initial-values="{ email: email }"
            :loading="isLoading"
            @update="onUpdateForm"
            @submit="handleSubmit"
        >
            <template #hidden>
                <input
                    type="password"
                    autocomplete="current-password"
                />
            </template>
        </UiForm>

        <UiSeparator
            label="or"
            label-class="bg-transparent backdrop-blur-3xl"
        />

        <div class="space-y-3">
            <UiButton
                intent="secondary"
                icon="github"
                class="w-full"
                @click="signInWithGitHub"
            >
                Continue with GitHub
            </UiButton>
            <UiButton
                intent="secondary"
                icon="google"
                class="w-full"
                @click="signInWithGoogle"
            >
                Continue with Google
            </UiButton>
        </div>
    </UiFormCard>
</template>
