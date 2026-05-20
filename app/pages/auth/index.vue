<script setup lang="ts">
import { safeParse } from 'valibot'
import { useRouteQuery } from '@vueuse/router'

import {
    OAUTH_ERROR_CODES,
    OAUTH_ERROR_MESSAGES,
    OAuthErrorSchema,
} from '~~/shared/utils/valibot/oauth-schema'
import OAuthButtons from '~/components/auth/oauth-buttons.vue'
import Card from '~/components/card.vue'
import Button from '~/components/ui/button/button.vue'
import LabeledSeparator from '~/components/ui/separator/labeled-separator.vue'
import { useToast } from '~/components/ui/toast/use-toast'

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
    const errorMessage =
        parseResult.success ?
            OAUTH_ERROR_MESSAGES[parseResult.output]
        :   OAUTH_ERROR_MESSAGES[OAUTH_ERROR_CODES.UNKNOWN_ERROR]

    toastError({
        title: errorMessage.title,
        description: errorMessage.description,
        icon: errorMessage.icon,
    })

    // Strip the `?error=` query so a refresh doesn't repeat the toast.
    await navigateTo('/auth', { replace: true })
}
</script>

<template>
    <Card
        as="main"
        title="Welcome"
        description="Sign in or create your account"
        intent="blur"
        class="w-full max-w-md"
    >
        <div class="flex flex-col gap-5">
            <OAuthButtons />

            <LabeledSeparator>or</LabeledSeparator>

            <Button
                intent="secondary"
                icon="tabler:mail"
                class="w-full"
                @click="navigateTo('/auth/login')"
            >
                Continue with Email
            </Button>
        </div>
    </Card>
</template>
