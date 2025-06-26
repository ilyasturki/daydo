<script lang="ts" setup>
import { version } from '@/package.json'
</script>

<template>
    <div class="mx-7 flex h-screen flex-col items-center justify-center gap-4">
        <slot />
    </div>
    <p class="fixed bottom-1.5 left-1.5 text-xs text-gray-500">
        v{{ version }}
    </p>
</template>
