<script lang="ts" setup>
import Calendar from '~/components/ui/calendar/calendar.vue'
import Popover from '~/components/ui/popover.vue'
import ExampleSection from './components/example-section.vue'
</script>

<template>
    <ExampleSection name="default">
        <Popover
            trigger-label="Open Popover"
            content-class="rounded border-2 bg-white p-4 shadow-lg dark:bg-gray-800"
        >
            Content of the popover
        </Popover>
        <Popover trigger-label="Open Calendar">
            <Calendar />
        </Popover>
    </ExampleSection>
</template>
