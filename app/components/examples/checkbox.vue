<script setup lang="ts">
import { buttonVariants } from '~/components/ui/button/button-variants'
import { constantCase } from 'change-case'

import ExampleSection from './components/example-section.vue'

const isChecked = ref(false)
const isCheckedInverted = computed({
    get: () => !isChecked.value,
    set: (val) => {
        isChecked.value = !val
    },
})
</script>

<template>
    <ExampleSection name="default">
        <div class="flex items-center gap-2">
            <UiCheckbox
                id="default-checkbox"
                v-model="isChecked"
                name="default-checkbox"
            />
            <UiLabel for="default-checkbox">Default Checkbox</UiLabel>
        </div>
        <div class="flex items-center gap-2">
            <UiCheckbox
                id="inverted-checkbox"
                v-model="isCheckedInverted"
                name="inverted-checkbox"
            />
            <UiLabel for="inverted-checkbox">Inverted Checkbox</UiLabel>
        </div>
    </ExampleSection>

    <ExampleSection name="sizes">
        <div
            v-for="size in typedObjectKeys(buttonVariants.variants.size)"
            :key="size"
            class="flex items-center gap-2"
        >
            <UiCheckbox
                :id="`${size}-checkbox`"
                v-model="isChecked"
                :name="`${size}-checkbox`"
                :size="size"
            />
            <UiLabel :for="`${size}-checkbox`">
                {{ constantCase(size) }} Checkbox
            </UiLabel>
        </div>
    </ExampleSection>
</template>
