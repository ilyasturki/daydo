<script lang="ts" setup>
import { UiButton } from '#components'

export type TableOfContentItem = {
    label: string
    link: Link
}

const props = withDefaults(
    defineProps<{
        title: TableOfContentItem
        items: TableOfContentItem[]
        buttonComponent?: Component
    }>(),
    {
        buttonComponent: UiButton,
    },
)
</script>

<template>
    <nav class="flex flex-col gap-1 text-sm">
        <h3>
            <component
                :is="props.buttonComponent"
                :href="props.title.link"
                intent="ghost"
                size="sm"
                class="justify-start text-base font-medium"
            >
                {{ props.title.label }}
            </component>
        </h3>

        <template
            v-for="item of props.items"
            :key="item.label"
        >
            <component
                :is="props.buttonComponent"
                :href="item.link"
                intent="lighted"
                size="sm"
                class="justify-start"
            >
                {{ item.label }}
            </component>
        </template>
    </nav>
</template>
