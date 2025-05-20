<script lang="ts" setup>
import { capitalCase, constantCase } from 'change-case'
import { menuVariants } from '@/components/ui/select/menu-variants'
import ExampleSection from './components/example-section.vue'

const items = [
    {
        value: 'New Tab',
        label: 'New Tab',
        select: () => alert('New Tab !'),
    },
    {
        value: 'New Window',
        label: 'New Window',
        select: () => alert('New Window !'),
    },
    {
        value: 'Open Location',
        label: 'Open Location',
        select: () => alert('Open Location !'),
    },
]
</script>

<template>
    <ExampleSection name="default">
        <UiDropdownMenu
            trigger-label="Dropdown"
            :items="items"
        />
        <UiDropdownMenu
            :trigger="{ icon: 'menu' }"
            :items="items"
        />
    </ExampleSection>

    <ExampleSection name="intents">
        <UiDropdownMenu
            v-for="intent in typedObjectKeys(menuVariants.variants.intent)"
            :key="intent"
            :items="items"
            :trigger-label="`${capitalCase(intent)} Dropdown`"
            :intent="intent"
        />
    </ExampleSection>
    <ExampleSection name="sizes">
        <UiDropdownMenu
            v-for="size in typedObjectKeys(menuVariants.variants.size)"
            :key="size"
            :items="items"
            :trigger-label="`${constantCase(size)} Dropdown`"
            :size="size"
        />
    </ExampleSection>
</template>
