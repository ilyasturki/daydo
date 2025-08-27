<script lang="ts" setup>
import ExampleSection from './components/example-section.vue'
</script>

<template>
    <ExampleSection name="default">
        <UiPopover
            trigger-label="Open Popover"
            content-class="rounded border-2 bg-white p-4 shadow-lg dark:bg-gray-800"
        >
            Content of the popover
        </UiPopover>
        <UiPopover trigger-label="Open Calendar">
            <UiCalendar />
        </UiPopover>
    </ExampleSection>
</template>
