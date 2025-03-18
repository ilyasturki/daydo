<script lang="ts" setup>
definePageMeta({
    middleware: 'only-dev',
})

const component = ref('Buttons')
const components = ['Buttons', 'Inputs']
</script>

<template>
    <div class="flex w-full flex-col items-center justify-center gap-5 p-5">
        <UiSelect
            v-model="component"
            placeholder="Select a component ..."
            label="Component Selection"
            :items="components"
            size="lg"
        />

        <UiSeparator
            orientation="horizontal"
        />

        <TestButtons />
    </div>
</template>
