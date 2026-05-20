<script setup lang="ts">
import OAuthButtons from '~/components/auth/oauth-buttons.vue'
import Card from '~/components/card.vue'
import Anchor from '~/components/ui/anchor/anchor.vue'

definePageMeta({
    layout: 'form',
    middleware: 'exclude-authenticated',
})

useHead({ title: 'Forgot Password' })
</script>

<template>
    <Card
        as="main"
        title="Forgot Password"
        description="Sign in with Google or GitHub to recover your account"
        intent="blur"
        class="w-full max-w-md"
    >
        <div class="flex flex-col gap-5">
            <p class="text-sm text-muted-foreground">
                DayDo doesn't send password reset emails. Sign in with the
                Google or GitHub account linked to your email, then set a new
                password from your preferences.
            </p>

            <OAuthButtons />
        </div>
    </Card>

    <Anchor
        href="/auth/login"
        icon="undo"
        icon-position="end"
        class="mt-4 self-start"
    >
        Back to Sign In
    </Anchor>
</template>
