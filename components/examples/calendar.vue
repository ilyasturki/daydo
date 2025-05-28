<script lang="ts" setup>
import ExampleSection from './components/example-section.vue'
import { Temporal } from 'temporal-polyfill'

const date = ref(Temporal.Now.plainDateISO())
</script>

<template>
    <ExampleSection name="values">
        <UiText>Current Date : {{ date }}</UiText>
    </ExampleSection>

    <ExampleSection name="default">
        <UiCalendar v-model="date" />
    </ExampleSection>

    <ExampleSection name="prevent-selection">
        <UiCalendar
            v-model="date"
            :prevent-deselect="true"
        />
    </ExampleSection>
</template>
