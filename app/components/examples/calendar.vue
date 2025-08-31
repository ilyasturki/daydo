<script lang="ts" setup>
import { Temporal } from 'temporal-polyfill'

import { calendarVariants } from '~/components/ui/calendar/calendar-variants'
import Calendar from '~/components/ui/calendar/calendar.vue'
import { typedObjectKeys } from '~/utils/utils'
import ExampleSection from './components/example-section.vue'

const date = ref(Temporal.Now.plainDateISO())
</script>

<template>
    <ExampleSection name="values">
        <p>Current Date : {{ date }}</p>
    </ExampleSection>

    <ExampleSection name="default">
        <Calendar
            v-for="intent in typedObjectKeys(calendarVariants.variants.intent)"
            :key="intent"
            v-model="date"
            :intent="intent"
        />
    </ExampleSection>

    <ExampleSection name="prevent-selection">
        <Calendar
            v-model="date"
            :prevent-deselect="true"
        />
    </ExampleSection>
</template>
