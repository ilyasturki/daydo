<script setup lang="ts">
import { constantCase } from 'change-case'

import { buttonVariants } from '~/components/ui/button/button-variants'
import Checkbox from '~/components/ui/checkbox.vue'
import Label from '~/components/ui/label.vue'
import { typedObjectKeys } from '~/utils/utils'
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
            <Checkbox
                id="default-checkbox"
                v-model="isChecked"
                name="default-checkbox"
            />
            <Label for="default-checkbox">Default Checkbox</Label>
        </div>
        <div class="flex items-center gap-2">
            <Checkbox
                id="inverted-checkbox"
                v-model="isCheckedInverted"
                name="inverted-checkbox"
            />
            <Label for="inverted-checkbox">Inverted Checkbox</Label>
        </div>
    </ExampleSection>

    <ExampleSection name="sizes">
        <div
            v-for="size in typedObjectKeys(buttonVariants.variants.size)"
            :key="size"
            class="flex items-center gap-2"
        >
            <Checkbox
                :id="`${size.toString()}-checkbox`"
                v-model="isChecked"
                :name="`${size.toString()}-checkbox`"
                :size="size"
            />
            <Label :for="`${size.toString()}-checkbox`">
                {{ constantCase(size.toString()) }} Checkbox
            </Label>
        </div>
    </ExampleSection>
</template>
