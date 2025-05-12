<script setup lang="ts">
import ExampleSection from './components/example-section.vue'
import WithIndicator from './components/with-indicator.vue'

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

    <ExampleSection name="types">
        <UiSelect
            v-model="fruit"
            :items="items"
            placeholder="Solid Selection ..."
            intent="solid"
            class="min-w-60"
        />

        <UiSelect
            v-model="fruit"
            :items="items"
            placeholder="Accent Selection ..."
            intent="accent"
            class="min-w-60"
        />
        <UiSelect
            v-model="fruit"
            :items="items"
            placeholder="Soft Selection ..."
            intent="soft"
            class="min-w-60"
        />
        <UiSelect
            v-model="fruit"
            :items="items"
            placeholder="Outline Selection ..."
            intent="outline"
            class="min-w-60"
        />
        <UiSelect
            v-model="fruit"
            :items="items"
            placeholder="Link Selection ..."
            intent="link"
            class="min-w-60"
        />
    </ExampleSection>

    <ExampleSection name="sizes">
        <UiSelect
            v-model="fruit"
            :items="items"
            placeholder="XS Selection ..."
            size="xs"
            class="min-w-60"
        />
        <UiSelect
            v-model="fruit"
            :items="items"
            placeholder="SM Selection ..."
            size="sm"
            class="min-w-60"
        />
        <UiSelect
            v-model="fruit"
            :items="items"
            placeholder="MD Selection ..."
            size="md"
            class="min-w-60"
        />
        <UiSelect
            v-model="fruit"
            :items="items"
            placeholder="LG Selection ..."
            size="lg"
            class="min-w-60"
        />
        <UiSelect
            v-model="fruit"
            :items="items"
            placeholder="XL Selection ..."
            size="xl"
            class="min-w-60"
        />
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
