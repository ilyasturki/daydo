<script lang="ts" setup>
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
    </ExampleSection>
</template>
