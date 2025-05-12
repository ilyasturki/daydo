<script lang="ts" setup>
import ExampleSection from './components/example-section.vue'
import WithIndicator from './components/with-indicator.vue'
</script>

<template>
    <ExampleSection name="default">
        <UiButton>Default Button</UiButton>
    </ExampleSection>

    <ExampleSection name="types">
        <UiButton intent="solid">Solid Button</UiButton>
        <UiButton intent="accent">Accent Button</UiButton>
        <UiButton intent="soft">Soft Button</UiButton>
        <UiButton intent="outline">Outline Button</UiButton>
        <UiButton intent="ghost">Ghost Button</UiButton>
        <UiButton intent="destructive">Destructive Button</UiButton>
        <UiButton intent="link">Link Button</UiButton>
        <UiButton intent="lighted">Lighted Button</UiButton>
    </ExampleSection>

    <ExampleSection name="sizes">
        <UiButton size="xs">XS Button</UiButton>
        <UiButton size="sm">SM Button</UiButton>
        <UiButton size="md">MD Button</UiButton>
        <UiButton size="lg">LG Button</UiButton>
        <UiButton size="xl">XL Button</UiButton>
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
            href="/ui-examples/button"
            intent="link"
        >
            Go To Overview
        </UiButton>

        <UiButton
            href="/ui-examples/button"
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
