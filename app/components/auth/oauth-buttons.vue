<script setup lang="ts">
import Button from '~/components/ui/button/button.vue'

type OAuthProvider = 'google' | 'github'

const loadingProvider = ref<OAuthProvider>()

async function continueWith(provider: OAuthProvider) {
    try {
        loadingProvider.value = provider
        await navigateTo(`/auth/${provider}`, { external: true })
    } catch {
        loadingProvider.value = undefined
    }
}
</script>

<template>
    <div class="space-y-3">
        <Button
            intent="secondary"
            icon="google"
            class="w-full"
            :loading="loadingProvider === 'google'"
            @click="continueWith('google')"
        >
            Continue with Google
        </Button>
        <Button
            intent="secondary"
            icon="github"
            class="w-full"
            :loading="loadingProvider === 'github'"
            @click="continueWith('github')"
        >
            Continue with GitHub
        </Button>
    </div>
</template>
