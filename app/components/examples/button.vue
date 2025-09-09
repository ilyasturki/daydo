<script lang="ts" setup>
import ButtonAnchor from '~/components/ui/anchor/button-anchor.vue'
import { buttonVariants } from '~/components/ui/button/button-variants'
import Button from '~/components/ui/button/button.vue'
import { typedObjectKeys } from '~/utils/utils'
import ExampleSection from './components/example-section.vue'
import WithIndicator from './components/with-indicator.vue'
</script>

<template>
    <ExampleSection name="default">
        <Button>Default Button</Button>
    </ExampleSection>

    <ExampleSection name="intents">
        <Button
            v-for="intent in typedObjectKeys(buttonVariants.variants.intent)"
            :key="intent"
            :intent="intent"
        >
            <span class="capitalize">{{ intent }}</span> Button
        </Button>
    </ExampleSection>

    <ExampleSection name="sizes">
        <Button
            v-for="size in typedObjectKeys(buttonVariants.variants.size)"
            :key="size"
            :size="size"
        >
            <span class="uppercase">{{ size }}</span> Button
        </Button>
    </ExampleSection>

    <ExampleSection name="icons">
        <Button
            icon="check"
            icon-position="start"
        >
            Icon at Start
        </Button>

        <Button
            icon="chevron-up"
            icon-position="end"
        >
            Icon at End
        </Button>

        <Button
            aria-label="Copy"
            icon="menu"
            :is-squared="true"
        />

        <Button
            icon="undo"
            icon-size="2em"
        >
            Custom Icon Size
        </Button>

        <Button :loading="true">Loading</Button>
    </ExampleSection>

    <ExampleSection name="anchors">
        <ButtonAnchor href="/ui/button"> Go To Overview </ButtonAnchor>

        <ButtonAnchor
            href="/ui/button"
            icon="check"
        >
            Link with Icon
        </ButtonAnchor>
    </ExampleSection>

    <ExampleSection name="groups">
        <div class="flex">
            <Button :is-grouped="true">Horizontal</Button>
            <Button :is-grouped="true">Group</Button>
        </div>

        <div class="flex flex-col">
            <div class="group">
                <Button :is-grouped="true">Vertical</Button>
            </div>
            <div class="group">
                <Button
                    :is-grouped="true"
                    class="w-full"
                >
                    Group
                </Button>
            </div>
        </div>

        <div class="flex flex-col">
            <div class="group flex">
                <Button :is-grouped="true">Rectangle</Button>
                <Button :is-grouped="true">Group</Button>
            </div>
            <div class="group flex">
                <Button
                    class="grow"
                    :is-grouped="true"
                >
                    All
                </Button>
                <Button :is-grouped="true">Around</Button>
            </div>
        </div>
    </ExampleSection>

    <ExampleSection name="edge_case">
        <WithIndicator label="Empty Button">
            <Button />
        </WithIndicator>
        <WithIndicator label="Empty Squared Button">
            <Button :is-squared="true" />
        </WithIndicator>

        <Button class="w-full">Full Width Button</Button>
    </ExampleSection>
</template>
