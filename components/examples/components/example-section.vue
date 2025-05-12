<script setup lang="ts">
import { capitalCase, snakeCase } from 'change-case'

const props = defineProps<{
    name: string
}>()

const sectionId = computed(() => {
    return snakeCase(props.name)
})
const sectionLabel = computed(() => {
    return capitalCase(props.name)
})

defineSlots<{ default: void }>()
</script>
<template>
    <section
        :id="sectionId"
        class="flex w-full flex-col items-center justify-center gap-5"
    >
        <h2 class="w-full">
            <UiButton
                :href="`#${sectionId}`"
                intent="lighted"
                class="w-full p-0"
                size="none"
            >
                <UiSeparator
                    :label="sectionLabel"
                    :label-props="{ intent: 'none' }"
                    :decorative="true"
                    color="none"
                    class="bg-current"
                />
            </UiButton>
        </h2>

        <slot />
    </section>
</template>
