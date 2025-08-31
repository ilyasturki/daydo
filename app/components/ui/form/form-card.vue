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
                'space-y-15 bg-card/40 shadow-brutal sm:w-md dark:bg-card/60 w-full rounded-md border-2 border-gray-900 p-5 shadow-gray-800 backdrop-blur-[5px] dark:border-gray-50 dark:shadow-gray-200',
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
