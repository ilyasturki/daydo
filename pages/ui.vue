<script lang="ts" setup>
import { TestButtons, TestEmpty, TestInputs } from '#components'

definePageMeta({
    middleware: 'only-dev',
})

const componentName = ref('Inputs')
const components = ['Buttons', 'Inputs']

const component = computed(() => {
    switch (componentName.value) {
        case 'Buttons':
            return TestButtons
        case 'Inputs':
            return TestInputs
        default:
            return TestEmpty
    }
})
</script>

<template>
    <div class="flex w-full flex-col items-center justify-center gap-5 p-5">
        <UiSelect
            v-model="componentName"
            placeholder="Select a component ..."
            label="Component Selection"
            :items="components"
            size="lg"
        />

        <UiSeparator orientation="horizontal" />

        <component :is="component" />
    </div>
</template>
