<script lang="ts" setup>
definePageMeta({
    layout: 'form',
    middleware: 'no-auth',
})

const { errors, handleSubmit, formFetch } = useForm<SignUpData>(onSubmit)
const email = useRequiredFormEmail()

async function onSubmit(values: SignUpData) {
    await formFetch(`/api/auth/create-password`, {
        method: 'POST',
        body: values,
    })

    await navigateTo('/')
}
</script>

<template>
    <UiFormCard
        title="Create Password"
        subtitle="You don't have a password yet. Create one now."
    >
        <UiForm
            v-model:errors="errors"
            :schema="CreatePasswordSchema"
            submit-label="Create"
            :initial-values="{ email: email }"
            @submit="handleSubmit"
        />
    </UiFormCard>

    <UiButton
        link="/"
        variant="link"
        icon="line-md:chevron-small-triple-right"
        icon-position="end"
        label="Skip password creation"
        class="font-medium"
    />
</template>
