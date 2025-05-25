<script lang="ts" setup>
import ExampleSection from './components/example-section.vue'
import WithIndicator from './components/with-indicator.vue'
import { buttonVariants } from '@/components/ui/button/button-variants'
</script>

<template>
    <ExampleSection name="default">
        <UiButton>Default Button</UiButton>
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
            icon="tabler:check"
            icon-position="start"
        >
            Icon at Start
        </UiButton>

        <UiButton
            icon="tabler:chevron-up"
            icon-position="end"
        >
            Icon at End
        </UiButton>

        <UiButton
            aria-label="Copy"
            icon="tabler:copy"
            :is-squared="true"
        />

        <UiButton
            icon="tabler:copy"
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
            icon="chevron-tabler:external-link"
            intent="link"
        >
            Link with Icon
        </UiButton>
    </ExampleSection>

    <ExampleSection name="groups">
        <div class="flex">
            <UiButton :is-grouped="true">Horizontal</UiButton>
            <UiButton :is-grouped="true">Group</UiButton>
        </div>

        <div class="flex flex-col">
            <div class="group">
                <UiButton :is-grouped="true">Vertical</UiButton>
            </div>
            <div class="group">
                <UiButton
                    :is-grouped="true"
                    outer-class="w-full"
                >
                    Group
                </UiButton>
            </div>
        </div>

        <div class="flex flex-col">
            <div class="group flex">
                <UiButton :is-grouped="true">Rectangle</UiButton>
                <UiButton :is-grouped="true">Group</UiButton>
            </div>
            <div class="group flex">
                <UiButton
                    outer-class="grow"
                    :is-grouped="true"
                >
                    All
                </UiButton>
                <UiButton :is-grouped="true">Around</UiButton>
            </div>
        </div>
    </ExampleSection>

    <ExampleSection name="edge_case">
        <WithIndicator label="Empty Button">
            <UiButton />
        </WithIndicator>
        <WithIndicator label="Empty Squared Button">
            <UiButton :is-squared="true" />
        </WithIndicator>

        <UiButton outer-class="w-full">Full Width Button</UiButton>
    </ExampleSection>
</template>
