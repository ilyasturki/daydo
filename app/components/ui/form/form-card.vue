<script lang="ts" setup>
import type { HTMLAttributes } from 'vue'

const props = defineProps<{
    title: string
    subtitle: string
    class?: HTMLAttributes['class']
    slotClass?: HTMLAttributes['class']
}>()

defineSlots<{ default: void }>()
</script>

<template>
    <main
        :class="
            cn(
                'w-full space-y-15 rounded-md border-2 border-gray-900 bg-card/40 p-5 shadow-brutal shadow-gray-800 backdrop-blur-[5px] sm:w-md dark:border-gray-50 dark:bg-card/60 dark:shadow-gray-200',
                props.class,
            )
        "
    >
        <header class="space-y-2">
            <h1 class="text-3xl font-bold">{{ props.title }},</h1>
            <h2 class="font-semibold text-gray-500">{{ props.subtitle }}</h2>
        </header>

        <div :class="props.slotClass">
            <slot />
        </div>
    </main>
</template>
