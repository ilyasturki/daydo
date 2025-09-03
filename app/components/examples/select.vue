<script setup lang="ts">
import { capitalCase, constantCase } from 'change-case'

import { menuVariants } from '~/components/ui/select/menu-variants'
import Select from '~/components/ui/select/select.vue'
import { typedObjectKeys } from '~/utils/utils'
import ExampleSection from './components/example-section.vue'
import WithIndicator from './components/with-indicator.vue'

const fruit = ref<string>()
const fruitDefault = ref('Apple')
const items = ['Apple', 'Banana', 'Blueberry', 'Grapes', 'Pineapple']

const selectFruit = ref<string>()
const selectItems = [
    { value: 'apple', label: 'Apple' },
    { value: 'banana', label: 'Banana' },
    { value: 'blueberry', label: 'Blueberry' },
    { value: 'grapes', label: 'Grapes' },
    { value: 'pineapple', label: 'Pineapple' },
]
</script>

<template>
    <ExampleSection name="value">
        <pre class="text-xs">Fruit:: {{ fruit }}</pre>
        <pre class="text-xs">Fruit Default:: {{ fruitDefault }}</pre>
        <pre class="text-xs">Select Fruit:: {{ selectFruit }}</pre>
    </ExampleSection>

    <ExampleSection name="default">
        <Select
            v-model="fruitDefault"
            :items="items"
            placeholder="Choose Fruit with default..."
            trigger-class="min-w-60"
            aria-label="Select fruit"
        />
        <Select
            v-model="fruit"
            :items="items"
            placeholder="Choose Fruit ..."
            trigger-class="min-w-60"
            aria-label="Select fruit"
        />
        <Select
            v-model="selectFruit"
            :items="selectItems"
            placeholder="Choose Select Fruit ..."
            trigger-class="min-w-60"
            aria-label="Select fruit"
        />
    </ExampleSection>

    <ExampleSection name="intents">
        <Select
            v-for="intent in typedObjectKeys(menuVariants.variants.intent)"
            :key="intent"
            v-model="fruit"
            :items="items"
            :placeholder="`${capitalCase(intent)} Selection ...`"
            :intent="intent"
            trigger-class="min-w-60"
            aria-label="Select fruit"
        />
    </ExampleSection>

    <ExampleSection name="sizes">
        <Select
            v-for="size in typedObjectKeys(menuVariants.variants.size)"
            :key="size"
            v-model="fruit"
            :items="items"
            :placeholder="`${constantCase(size)} Selection ...`"
            :size="size"
            trigger-class="min-w-60"
            aria-label="Select fruit"
        />
    </ExampleSection>

    <ExampleSection name="miscellaneous">
        <WithIndicator label="Empty Placeholder">
            <Select
                v-model="fruit"
                :items="items"
                placeholder=""
                aria-label="Select fruit"
            />
        </WithIndicator>

        <WithIndicator label="Default Width">
            <Select
                v-model="fruit"
                :items="items"
                placeholder="Choose Fruit ..."
                aria-label="Select fruit"
            />
        </WithIndicator>

        <WithIndicator label="Reka Label">
            <Select
                v-model="fruit"
                :items="items"
                placeholder="Choose Fruit ..."
                aria-label="Select fruit"
                trigger-class="min-w-60"
                :reka-value="true"
            />
        </WithIndicator>
    </ExampleSection>
</template>
