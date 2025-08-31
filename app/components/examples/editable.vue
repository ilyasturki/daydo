<script lang="ts" setup>
import Editable from '~/components/ui/editable.vue'
import ExampleSection from './components/example-section.vue'
</script>

<template>
    <ExampleSection name="basic usage">
        <Editable default-value="Click to edit" />

        <Editable placeholder="Empty value with placeholder" />

        <Editable
            default-value="This is a long text that will be truncated if it exceeds the max-width of the editable area."
            class="max-w-xs"
        />
    </ExampleSection>

    <ExampleSection name="states">
        <Editable
            default-value="This is disabled"
            :disabled="true"
        />

        <Editable
            default-value="This is readonly"
            :readonly="true"
        />

        <Editable
            default-value="This text will be selected on focus"
            :select-on-focus="true"
        />

        <Editable
            default-value="Max 20 chars"
            :max-length="20"
        />

        <Editable
            default-value="Started in edit mode"
            :start-with-edit-mode="true"
        />
    </ExampleSection>

    <ExampleSection name="submit modes">
        <Editable
            default-value="Submit on blur"
            submit-mode="blur"
        />

        <Editable
            default-value="Submit on enter"
            submit-mode="enter"
        />

        <Editable
            default-value="No submit mode"
            submit-mode="none"
        />
    </ExampleSection>

    <ExampleSection name="activation modes">
        <Editable
            default-value="Click to activate"
            activation-mode="focus"
        />

        <Editable
            default-value="Double-click to activate"
            activation-mode="dblclick"
        />

        <Editable
            default-value="No activation trigger"
            activation-mode="none"
        />
    </ExampleSection>

    <ExampleSection name="custom styling">
        <Editable
            default-value="Full width bordered editable"
            class="w-full rounded-md border border-gray-300 p-2"
        />
    </ExampleSection>
</template>
