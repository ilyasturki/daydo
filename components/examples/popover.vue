<script lang="ts" setup>
import ExampleSection from './components/example-section.vue'
</script>

<template>
    <ExampleSection name="default">
        <UiPopover
            trigger-label="Open Popover"
            content-class="p-4 border-2 rounded bg-white shadow-lg dark:bg-gray-800"
        >
            Content of the popover
        </UiPopover>
        <UiPopover trigger-label="Open Calendar">
            <UiCalendar />
        </UiPopover>
    </ExampleSection>
</template>
