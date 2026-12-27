<script lang="ts" setup>
import type { CreatePasswordData } from '~~/shared/types/database/user'
import { logger } from '~~/shared/utils/logger'
import { CreatePasswordSchema } from '~~/shared/utils/valibot/user-schema'
import OAuthButtons from '~/components/auth/oauth-buttons.vue'
import Card from '~/components/card.vue'
import Anchor from '~/components/ui/anchor/anchor.vue'
import Form from '~/components/ui/form/form.vue'
import { useForm } from '~/composables/auth/use-form'
import { useRequiredUser } from '~/composables/auth/use-required-user'

definePageMeta({
    middleware: 'only-authenticated',
    layout: 'form',
})

const user = useRequiredUser()
if (user.value.hasPassword) {
    logger.warn('User already has a password. No need to create one.')
    await navigateTo(TASKS_ROUTE)
}

useHead({ title: 'Create Password' })

const { errors, isLoading, handleSubmit, formFetch } =
    useForm<CreatePasswordData>(onSubmit)
const { fetch: refresh } = useUserSession()

const mustSignInAgain = ref(false)

async function onSubmit(values: CreatePasswordData) {
    await formFetch(`/api/auth/set-password`, {
        method: 'POST',
        body: values,
    }).catch((error) => {
        mustSignInAgain.value = error.status === 403
        throw error
    })

    await refresh()
    await navigateTo(TASKS_ROUTE)
}
</script>

<template>
    <Card
        as="main"
        title="Create Password"
        description="You don't have a password yet. Create one now so you can sign in faster."
        intent="blur"
        class="w-full max-w-md"
    >
        <Form
            v-model:errors="errors"
            :schema="CreatePasswordSchema"
            submit-label="Create"
            :loading="isLoading"
            @submit="handleSubmit"
        >
            <template #extra-submit>
                <OAuthButtons
                    v-if="mustSignInAgain"
                    class="w-full"
                />
            </template>
        </Form>
    </Card>

    <Anchor
        :href="TASKS_ROUTE"
        icon="skip"
        icon-position="end"
        class="mt-4 self-start"
    >
        Skip password creation
    </Anchor>
</template>
