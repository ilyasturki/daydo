<script lang="ts" setup>
import { Temporal } from 'temporal-polyfill'

import { calendarVariants } from '@/components/ui/calendar/calendar-variants'
import ExampleSection from './components/example-section.vue'

const date = ref(Temporal.Now.plainDateISO())
</script>

<template>
    <ExampleSection name="values">
        <UiText>Current Date : {{ date }}</UiText>
    </ExampleSection>

    <ExampleSection name="default">
        <UiCalendar
            v-for="intent in typedObjectKeys(calendarVariants.variants.intent)"
            :key="intent"
            v-model="date"
            :intent="intent"
        />
    </ExampleSection>

    <ExampleSection name="prevent-selection">
        <UiCalendar
            v-model="date"
            :prevent-deselect="true"
        />
    </ExampleSection>
</template>
