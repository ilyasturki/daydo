<script setup lang="ts">
import { capitalCase, snakeCase } from 'change-case'

import Anchor from '~/components/ui/anchor/anchor.vue'
import LabeledSeparator from '~/components/ui/separator/labeled-separator.vue'

const props = defineProps<{
    name: string
}>()

defineSlots<{ default: () => void }>()

const sectionId = computed(() => {
    return snakeCase(props.name)
})
const sectionLabel = computed(() => {
    return capitalCase(props.name)
})
</script>

<template>
    <section
        :id="sectionId"
        class="flex w-full flex-col items-center justify-center gap-5"
    >
        <h2 class="w-full">
            <Anchor
                :href="`#${sectionId}`"
                intent="vibrant"
                class="w-full"
            >
                <LabeledSeparator :decorative="true">
                    {{ sectionLabel }}
                </LabeledSeparator>
            </Anchor>
        </h2>

        <slot />
    </section>
</template>
