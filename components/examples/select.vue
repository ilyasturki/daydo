<script setup lang="ts">
import ExampleSection from './components/example-section.vue'
import WithIndicator from './components/with-indicator.vue'
import { capitalCase, constantCase } from 'change-case'
import { selectVariants } from '@/components/ui/select/select-variants'

const fruit = ref()
const items = ['Apple', 'Banana', 'Blueberry', 'Grapes', 'Pineapple']
</script>

<template>
    <ExampleSection name="default">
        <UiSelect
            v-model="fruit"
            :items="items"
            placeholder="Choose Fruit ..."
            class="min-w-60"
        />
    </ExampleSection>

    <ExampleSection name="intents">
        <UiSelect
            v-for="intent in typedObjectKeys(selectVariants.variants.intent)"
            :key="intent"
            v-model="fruit"
            :items="items"
            :placeholder="`${capitalCase(intent)} Selection ...`"
            :intent="intent"
            class="min-w-60"
        >
            <span class="capitalize">{{ intent }}</span> Button
        </UiSelect>
    </ExampleSection>

    <ExampleSection name="sizes">
        <UiSelect
            v-for="size in typedObjectKeys(selectVariants.variants.size)"
            :key="size"
            v-model="fruit"
            :items="items"
            :placeholder="`${constantCase(size)} Selection ...`"
            :size="size"
            class="min-w-60"
        >
            <span class="capitalize">{{ size }}</span> Button
        </UiSelect>
    </ExampleSection>

    <ExampleSection name="miscellaneous">
        <WithIndicator label="Empty Placeholder">
            <UiSelect
                v-model="fruit"
                :items="items"
                placeholder=""
            />
        </WithIndicator>

        <WithIndicator label="Default Width">
            <UiSelect
                v-model="fruit"
                :items="items"
                placeholder="Choose Fruit ..."
            />
        </WithIndicator>
    </ExampleSection>
</template>
