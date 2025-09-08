<script lang="ts" setup>
import { buttonVariants } from '~/components/ui/button/button-variants'
import Toggle from '~/components/ui/toggle.vue'
import { typedObjectKeys } from '~/utils/utils'
import ExampleSection from './components/example-section.vue'

const value = ref(false)
</script>

<template>
    <ExampleSection name="examples">
        <Toggle
            v-model="value"
            icon-on="check"
            icon-off="close"
        />
    </ExampleSection>

    <ExampleSection name="intents">
        <Toggle
            v-for="intent in typedObjectKeys(buttonVariants.variants.intent)"
            :key="intent"
            v-slot="{ state }"
            v-model="value"
            :intent="intent"
            icon-on="check"
            icon-off="close"
        >
            <span :class="state === 'on' ? 'uppercase' : 'lowercase'">
                {{ intent }}
            </span>
        </Toggle>
    </ExampleSection>

    <ExampleSection name="sizes">
        <Toggle
            v-for="size in typedObjectKeys(buttonVariants.variants.size)"
            :key="size"
            v-slot="{ state }"
            v-model="value"
            :size="size"
            icon-on="check"
            icon-off="close"
        >
            <span :class="state === 'on' ? 'uppercase' : 'lowercase'">
                {{ size }}
            </span>
        </Toggle>
    </ExampleSection>
</template>
