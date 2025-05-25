<script lang="ts" setup>
import { today, getLocalTimeZone } from '@internationalized/date'
import ExampleSection from './components/example-section.vue'

const date = ref(today(getLocalTimeZone()))
</script>

<template>
    <ExampleSection name="values">
        <UiText>Current Date : {{ date }}</UiText>
    </ExampleSection>

    <ExampleSection name="default">
        <UiCalendar v-model="date" />
    </ExampleSection>
</template>
