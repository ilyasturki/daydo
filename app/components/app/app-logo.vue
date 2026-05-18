<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import type { ClassValue } from 'tailwind-variants/lite'

import ButtonAnchor from '~/components/ui/anchor/button-anchor.vue'
import Checkbox from '~/components/ui/checkbox.vue'

const props = defineProps<{
    class?: ClassValue
}>()

const route = useRoute()
const isHomePage = computed(() => route.path === LANDING_ROUTE)
</script>

<template>
    <div
        v-if="isHomePage"
        :class="cn('flex items-center gap-2', props.class)"
    >
        <Checkbox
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
    <ButtonAnchor
        v-else
        :href="LANDING_ROUTE"
        intent="ghost"
        :class="props.class"
        inner-class="gap-2 p-1"
    >
        <Checkbox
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
    </ButtonAnchor>
</template>
