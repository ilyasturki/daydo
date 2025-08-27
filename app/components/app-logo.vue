<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

const props = defineProps<{
    class?: HTMLAttributes['class']
}>()

const route = useRoute()
const isHomePage = computed(() => route.path === HOME_URL)
</script>

<template>
    <div
        v-if="isHomePage"
        :class="cn('flex items-center gap-2', props.class)"
    >
        <UiCheckbox
            :model-value="true"
            name="title"
            intent="primary"
            size="xs"
            class="-translate-y-[1px]"
            aria-label="Interactive app icon"
        />
        <div class="text-xl font-bold text-foreground">
            Day<span class="text-primary-foreground">Do</span>
        </div>
    </div>
    <UiButton
        v-else
        :href="HOME_URL"
        intent="ghost"
        :outer-class="props.class"
        inner-class="gap-2 p-1"
    >
        <UiCheckbox
            :model-value="true"
            name="title"
            intent="primary"
            size="xs"
            class="-translate-y-[1px]"
            aria-label="Interactive app icon"
            @click.prevent
        />
        <div class="text-xl font-bold text-foreground">
            Day<span class="text-primary-foreground">Do</span>
        </div>
    </UiButton>
</template>
