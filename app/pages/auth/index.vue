<script setup lang="ts">
import type { AuthData } from '~~/shared/types/database/user'
import { AuthSchema } from '~~/shared/utils/valibot/user-schema'
import Button from '~/components/ui/button/button.vue'
import FormCard from '~/components/ui/form/form-card.vue'
import Form from '~/components/ui/form/form.vue'
import Separator from '~/components/ui/separator/separator.vue'
import { useForm } from '~/composables/auth/use-form'
import { useFormSession } from '~/composables/auth/use-form-session'

definePageMeta({
    layout: 'form',
    middleware: 'exclude-authenticated',
})

useHead({ title: 'Authentication' })

const { errors, isLoading, handleSubmit, formFetch } =
    useForm<AuthData>(onSubmit)
const { email } = useFormSession()

async function onSubmit(values: AuthData) {
    const { canSignIn } = await formFetch(`/api/users/${values.email}`)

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

function signInWithGitHub() {
    openInPopup('/api/auth/github')
}
function signInWithGoogle() {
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
    <FormCard
        title="Welcome"
        subtitle="Enter your email"
        slot-class="flex flex-col gap-5"
    >
        <Form
            v-model:errors="errors"
            :schema="AuthSchema"
            submit-label="Continue"
            :initial-values="{ email }"
            :loading="isLoading"
            @update="(data) => onUpdateForm(data)"
            @submit="(data) => handleSubmit(data)"
        >
            <template #hidden-fields>
                <input
                    type="password"
                    autocomplete="current-password"
                    aria-label="Password"
                />
            </template>
        </Form>

        <Separator
            label="or"
            label-class="bg-transparent backdrop-blur-3xl"
        />

        <div class="space-y-3">
            <Button
                intent="secondary"
                icon="github"
                class="w-full"
                @click="() => signInWithGitHub()"
            >
                Continue with GitHub
            </Button>
            <Button
                intent="secondary"
                icon="google"
                class="w-full"
                @click="() => signInWithGoogle()"
            >
                Continue with Google
            </Button>
        </div>
    </FormCard>
</template>
