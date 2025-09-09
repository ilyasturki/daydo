<script lang="ts" setup>
import { anchorVariants } from '~/components/ui/anchor/anchor-variants'
import Anchor from '~/components/ui/anchor/anchor.vue'
import { typedObjectKeys } from '~/utils/utils'
import ExampleSection from './components/example-section.vue'
import WithIndicator from './components/with-indicator.vue'
</script>

<template>
    <ExampleSection name="default">
        <Anchor href="#default">Default Link</Anchor>
    </ExampleSection>

    <ExampleSection name="intents">
        <Anchor
            v-for="intent in typedObjectKeys(anchorVariants.variants.intent)"
            :key="intent"
            href="#intents"
            :intent="intent"
        >
            <span class="capitalize">{{ intent }}</span> Link
        </Anchor>
    </ExampleSection>

    <ExampleSection name="sizes">
        <Anchor
            v-for="size in typedObjectKeys(anchorVariants.variants.size)"
            :key="size"
            href="#sizes"
            :size="size"
        >
            <span class="uppercase">{{ size }}</span> Link
        </Anchor>
    </ExampleSection>

    <ExampleSection name="icons">
        <Anchor
            href="#icons"
            icon="check"
            icon-position="start"
        >
            Icon at Start
        </Anchor>

        <Anchor
            href="#icons"
            icon="chevron-up"
            icon-position="end"
        >
            Icon at End
        </Anchor>

        <Anchor
            href="#icons"
            aria-label="Copy"
            icon="menu"
            :is-squared="true"
        />

        <Anchor
            href="#icons"
            icon="undo"
            icon-size="2em"
        >
            Custom Icon Size
        </Anchor>

        <Anchor
            href="#icons"
            :loading="true"
        >
            Loading
        </Anchor>

        <Anchor
            href="#icons"
            :disabled="true"
        >
            Disabled
        </Anchor>
    </ExampleSection>

    <ExampleSection name="edge_case">
        <WithIndicator label="Empty Link">
            <Anchor href="#edge_case" />
        </WithIndicator>
    </ExampleSection>
</template>
