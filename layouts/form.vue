<script lang="ts" setup>
import { version } from '@/package.json'
</script>

<template>
    <VisualUiBackgroundPattern
        speed="slow"
        animation-direction="top-right"
        class="absolute inset-0 -z-10"
    />
    <div class="mx-7 grid h-screen grid-rows-[1fr_auto_1fr] place-items-center">
        <UiButton
            href="/"
            intent="ghost"
            outer-class="scale-200"
        >
            <AppLogo />
        </UiButton>

        <div class="flex flex-col gap-2">
            <slot />
        </div>
    </div>
    <p class="fixed bottom-1.5 left-1.5 text-xs text-gray-500">
        v{{ version }}
    </p>
</template>
