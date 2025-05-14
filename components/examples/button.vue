<script lang="ts" setup>
import ExampleSection from './components/example-section.vue'
import WithIndicator from './components/with-indicator.vue'
import { buttonVariants } from '../ui/button/button-variants'

const log = () => logger.debug('clicked', crypto.randomUUID())

logger.debug('variants.variants', buttonVariants.variants)
logger.debug('variants.variants.intent', buttonVariants.variants.intent)
logger.debug('variants.variantKeys', buttonVariants.variantKeys)
</script>

<template>
    <ExampleSection name="default">
        <UiButton @click="log">Default Button</UiButton>
    </ExampleSection>

    <ExampleSection name="intents">
        <UiButton
            v-for="intent in typedObjectKeys(buttonVariants.variants.intent)"
            :key="intent"
            :intent="intent"
        >
            <span class="capitalize">{{ intent }}</span> Button
        </UiButton>
    </ExampleSection>

    <ExampleSection name="sizes">
        <UiButton
            v-for="size in typedObjectKeys(buttonVariants.variants.size)"
            :key="size"
            :size="size"
        >
            <span class="uppercase">{{ size }}</span> Button
        </UiButton>
    </ExampleSection>

    <ExampleSection name="icons">
        <UiButton
            icon="check"
            icon-position="start"
        >
            Icon at Start
        </UiButton>

        <UiButton
            icon="chevron-up"
            icon-position="end"
        >
            Icon at End
        </UiButton>

        <UiButton
            aria-label="Copy"
            icon="copy"
            :is-squared="true"
        />

        <UiButton
            icon="copy"
            icon-size="2em"
        >
            Custom Icon Size
        </UiButton>
    </ExampleSection>

    <ExampleSection name="links">
        <UiButton
            href="/ui/button"
            intent="link"
        >
            Go To Overview
        </UiButton>

        <UiButton
            href="/ui/button"
            icon="chevron-left"
            intent="link"
        >
            Link with Icon
        </UiButton>
    </ExampleSection>

    <ExampleSection name="edge_case">
        <WithIndicator label="Empty Button">
            <UiButton />
        </WithIndicator>

        <UiButton class="w-full">Full Width Button</UiButton>
    </ExampleSection>
</template>
