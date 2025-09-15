<script lang="ts" setup>
import { version } from '~~/package.json'
import AppLogo from '~/components/app/app-logo.vue'
import BackgroundPattern from '~/components/visual-ui/background-pattern.vue'

defineSlots<{ default: void }>()
</script>

<template>
    <BackgroundPattern
        speed="slow"
        animation-direction="top-right"
    />
    <p class="fixed bottom-1.5 left-1.5 text-xs text-gray-500">
        v{{ version }}
    </p>

    <div class="mx-7 grid h-screen grid-rows-[1fr_auto_1fr] place-items-center">
        <AppLogo class="scale-200" />

        <div class="flex flex-col gap-2">
            <slot />
        </div>
    </div>
</template>
