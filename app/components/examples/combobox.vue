<script setup lang="ts">
import ExampleSection from './components/example-section.vue'

const value = ref<string | undefined>(undefined)
const options = [
    'Apple',
    'Banana',
    'Orange',
    'Honeydew',
    'Grapes',
    'Watermelon',
    'Cantaloupe',
    'Pear',
]
</script>

<template>
    <div>Current value: {{ value }}</div>
    <ExampleSection name="combobox">
        <UiCombobox
            v-model="value"
            placeholder="Placeholder ..."
            :items="options"
        />
    </ExampleSection>
</template>
