<script lang="ts" setup>
import { navLinkVariants } from '~/components/ui/nav-link/nav-link-variants'
import NavLink from '~/components/ui/nav-link/nav-link.vue'
import { typedObjectKeys } from '~/utils/utils'
import ExampleSection from './components/example-section.vue'
import WithIndicator from './components/with-indicator.vue'
</script>

<template>
    <ExampleSection name="default">
        <NavLink href="#default">Default Link</NavLink>
    </ExampleSection>

    <ExampleSection name="intents">
        <NavLink
            v-for="intent in typedObjectKeys(navLinkVariants.variants.intent)"
            :key="intent"
            href="#intents"
            :intent="intent"
        >
            <span class="capitalize">{{ intent }}</span> Link
        </NavLink>
    </ExampleSection>

    <ExampleSection name="sizes">
        <NavLink
            v-for="size in typedObjectKeys(navLinkVariants.variants.size)"
            :key="size"
            href="#sizes"
            :size="size"
        >
            <span class="uppercase">{{ size }}</span> Link
        </NavLink>
    </ExampleSection>

    <ExampleSection name="icons">
        <NavLink
            href="#icons"
            icon="check"
            icon-position="start"
        >
            Icon at Start
        </NavLink>

        <NavLink
            href="#icons"
            icon="chevron-up"
            icon-position="end"
        >
            Icon at End
        </NavLink>

        <NavLink
            href="#icons"
            aria-label="Copy"
            icon="menu"
            :is-squared="true"
        />

        <NavLink
            href="#icons"
            icon="undo"
            icon-size="2em"
        >
            Custom Icon Size
        </NavLink>

        <NavLink
            href="#icons"
            :loading="true"
        >
            Loading
        </NavLink>
    </ExampleSection>

    <ExampleSection name="edge_case">
        <WithIndicator label="Empty Link">
            <NavLink href="#edge_case" />
        </WithIndicator>
    </ExampleSection>
</template>
