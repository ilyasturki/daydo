<script setup lang="ts">
import { safeParse } from 'valibot'
import { useRouteQuery } from '@vueuse/router'

import type { AuthData } from '~~/shared/types/database/user'
import {
    OAUTH_ERROR_CODES,
    OAUTH_ERROR_MESSAGES,
    OAuthErrorSchema,
} from '~~/shared/utils/valibot/oauth-schema'
import { AuthSchema } from '~~/shared/utils/valibot/user-schema'
import Card from '~/components/card.vue'
import Button from '~/components/ui/button/button.vue'
import Form from '~/components/ui/form/form.vue'
import LabeledSeparator from '~/components/ui/separator/labeled-separator.vue'
import { useToast } from '~/components/ui/toast/use-toast'
import { useForm } from '~/composables/auth/use-form'
import { useFormSession } from '~/composables/auth/use-form-session'

definePageMeta({
    layout: 'form',
    middleware: 'exclude-authenticated',
})

useHead({ title: 'Authentication' })

const errorCode = useRouteQuery('error')
const { toastError } = useToast()

if (errorCode.value) {
    await handleError(errorCode.value)
}

async function handleError(errorIdentifier: string | string[]) {
    const parseResult = safeParse(OAuthErrorSchema, errorIdentifier)

    if (!parseResult.success) {
        const fallbackMessage =
            OAUTH_ERROR_MESSAGES[OAUTH_ERROR_CODES.UNKNOWN_ERROR]

        toastError({
            title: fallbackMessage.title,
            description: fallbackMessage.description,
            icon: fallbackMessage.icon,
        })

        return
    }

    const errorMessage = OAUTH_ERROR_MESSAGES[parseResult.output]

    toastError({
        title: errorMessage.title,
        description: errorMessage.description,
        icon: errorMessage.icon,
    })

    await navigateTo('/auth', { replace: true })
}

const { errors, isLoading, handleSubmit, formFetch } =
    useForm<AuthData>(onSubmit)
const { email } = useFormSession()

const googleLoading = ref(false)
const githubLoading = ref(false)

async function handleGoogleClick() {
    try {
        googleLoading.value = true
        await navigateTo('/auth/google', {
            external: true,
        })
    } catch {
        googleLoading.value = false
    }
}
async function handleGithubClick() {
    try {
        githubLoading.value = true
        await navigateTo('/auth/github', {
            external: true,
        })
    } catch {
        githubLoading.value = false
    }
}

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

// Used for redirecting after login with oauth.
// The oauth popup will close and the main window will be redirected to the app page.
// const { loggedIn } = useUserSession()
// watch(loggedIn, () => {
//     if (loggedIn.value === true) {
//         navigateTo(TASK_URL)
//     }
// })
</script>

<template>
    <Card
        as="main"
        title="Welcome"
        description="Enter your email"
        intent="blur"
        class="w-full max-w-md"
    >
        <div class="flex flex-col gap-5">
            <Form
                v-model:errors="errors"
                :schema="AuthSchema"
                submit-label="Continue"
                :initial-values="{ email }"
                :loading="isLoading"
                @update="onUpdateForm"
                @submit="handleSubmit"
            >
                <!-- For email autocompletion -->
                <template #hidden-fields>
                    <input
                        type="password"
                        autocomplete="current-password"
                        aria-label="Password"
                    />
                </template>
            </Form>

            <LabeledSeparator>or</LabeledSeparator>

            <div class="space-y-3">
                <Button
                    intent="secondary"
                    icon="google"
                    class="w-full"
                    :loading="googleLoading"
                    @click="handleGoogleClick"
                >
                    Continue with Google
                </Button>
                <Button
                    intent="secondary"
                    icon="github"
                    class="w-full"
                    :loading="githubLoading"
                    @click="handleGithubClick"
                >
                    Continue with GitHub
                </Button>
            </div>
        </div>
    </Card>
</template>
