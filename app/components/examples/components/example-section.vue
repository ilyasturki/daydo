<script setup lang="ts">
import { capitalCase, snakeCase } from 'change-case'

import Button from '~/components/ui/button/button.vue'
import Separator from '~/components/ui/separator/separator.vue'

const props = defineProps<{
    name: string
}>()

defineSlots<{ default: void }>()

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
            <Button
                :href="`#${sectionId}`"
                intent="lighted"
                class="w-full"
            >
                <Separator
                    :label="sectionLabel"
                    :label-props="{ intent: 'none' }"
                    :decorative="true"
                    color="none"
                    class="bg-current"
                />
            </Button>
        </h2>

        <slot />
    </section>
</template>
