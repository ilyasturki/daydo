<script lang="ts" setup>
definePageMeta({
    middleware: 'only-authenticated',
    layout: 'form',
})

const user = useRequiredUser()
if (user.value.hasPassword) {
    logger.warn('User already has a password. Ne need to create one.')
    await navigateTo(TASKS_URL)
}

useHead({ title: 'Create Password' })

const { errors, isLoading, handleSubmit, formFetch } =
    useForm<CreatePasswordData>(onSubmit)

async function onSubmit(values: CreatePasswordData) {
    await formFetch(`/api/auth/create-password`, {
        method: 'POST',
        body: values,
    })

    await navigateTo(TASKS_URL)
}
</script>

<template>
    <UiFormCard
        title="Create Password"
        subtitle="You don't have a password yet. Create one now so you can sign in faster."
    >
        <UiForm
            v-model:errors="errors"
            :schema="CreatePasswordSchema"
            submit-label="Create"
            :loading="isLoading"
            @submit="handleSubmit"
        />
    </UiFormCard>

    <UiButton
        :href="TASKS_URL"
        intent="link"
        icon="skip"
        icon-position="end"
        inner-class="font-medium"
    >
        Skip password creation
    </UiButton>
</template>
