<script setup lang="ts">
import ExampleSection from './components/example-section.vue'

const colors = [
    'background',
    'foreground',
    'card',
    'card-foreground',
    'popover',
    'popover-foreground',
    'primary',
    'primary-hover',
    'primary-foreground',
    'secondary',
    'secondary-foreground',
    'muted',
    'muted-foreground',
    'accent',
    'accent-foreground',
    'destructive',
    'border',
    'input',
    'ring',
]
</script>

<template>
    <ExampleSection name="color_palette">
        <div
            v-for="color in colors"
            :key="color"
            class="flex w-full items-center gap-3 rounded-lg border bg-card p-4 shadow-xs"
        >
            <div
                class="size-16 flex-shrink-0 rounded-md border"
                :style="`background-color: var(--color-${color})`"
            />

            <div class="flex min-w-0 flex-col gap-1">
                <span class="text-sm font-medium">{{ color }}</span>
                <code class="text-muted-foreground font-mono text-xs">
                    --color-{{ color }}
                </code>
            </div>
        </div>
    </ExampleSection>
</template>
