<script lang="ts" setup>
import Button from '~/components/ui/button/button.vue'
import Select from '~/components/ui/select/select.vue'
import Tooltip from '~/components/ui/tooltip.vue'
import ExampleSection from './components/example-section.vue'
import WithIndicator from './components/with-indicator.vue'
</script>

<template>
    <ExampleSection name="basic">
        <Tooltip content="This is a basic tooltip">
            <Button>Hover me</Button>
        </Tooltip>

        <Tooltip content="Short tip">
            <Button
                icon="alert"
                :is-squared="true"
                aria-label="Information"
            />
        </Tooltip>

        <Tooltip
            content="This is a longer tooltip that demonstrates how the component handles extended text content"
        >
            <span class="cursor-help underline decoration-dotted"
                >Hover for long tooltip</span
            >
        </Tooltip>
    </ExampleSection>

    <ExampleSection name="content_variations">
        <Tooltip content="Quick help">
            <Button>Short Content</Button>
        </Tooltip>

        <Tooltip
            content="This tooltip contains a much longer description that wraps to multiple lines and shows how the component handles extended explanatory text"
        >
            <Button>Long Content</Button>
        </Tooltip>

        <Tooltip content="Save your work before closing">
            <Button>Action Tooltip</Button>
        </Tooltip>

        <Tooltip content="Ctrl+S">
            <Button>Keyboard Shortcut</Button>
        </Tooltip>
    </ExampleSection>

    <ExampleSection name="trigger_types">
        <Tooltip content="Standard button tooltip">
            <Button>Standard Button</Button>
        </Tooltip>

        <Tooltip content="External link tooltip">
            <a
                href="#"
                class="text-blue-600 hover:underline"
            >
                Link with tooltip
            </a>
        </Tooltip>

        <Tooltip content="Select tooltip">
            <div>
                <Select
                    model-value="Item A"
                    :items="['Item A', 'Item B', 'Item C']"
                    placeholder="Choose Fruit with default..."
                    aria-label="Select fruit"
                />
            </div>
        </Tooltip>
    </ExampleSection>

    <ExampleSection name="disabled_elements">
        <WithIndicator label="Tooltip on disabled button">
            <Tooltip content="This button is currently disabled">
                <Button :disabled="true">Disabled Button</Button>
            </Tooltip>
        </WithIndicator>

        <WithIndicator label="Tooltip on disabled icon button">
            <Tooltip content="Feature not available">
                <Button
                    icon="lock"
                    :is-squared="true"
                    :disabled="true"
                />
            </Tooltip>
        </WithIndicator>

        <WithIndicator label="Wrapper div for disabled elements">
            <Tooltip content="Login required to access this feature">
                <div class="inline-block">
                    <Button
                        :disabled="true"
                        intent="primary"
                    >
                        Premium Feature
                    </Button>
                </div>
            </Tooltip>
        </WithIndicator>
    </ExampleSection>

    <ExampleSection name="edge_cases">
        <WithIndicator label="Very long content">
            <Tooltip
                content="This is an extremely long tooltip that contains a lot of text to test how the component handles very lengthy descriptions and whether it wraps properly and maintains good readability when displayed on screen with multiple lines of content that could potentially cause layout issues"
            >
                <Button>Long Text Tooltip</Button>
            </Tooltip>
        </WithIndicator>

        <WithIndicator label="Single character content">
            <Tooltip content="✓">
                <Button>Single Char</Button>
            </Tooltip>
        </WithIndicator>

        <WithIndicator label="Special characters">
            <Tooltip
                content="Special chars: !@#$%^&*()[]{}|;':&quot;,.<>?/~`±§"
            >
                <Button>Special Characters</Button>
            </Tooltip>
        </WithIndicator>

        <WithIndicator label="Numbers and symbols">
            <Tooltip content="Price: $99.99 (includes 15% tax)">
                <Button>Price Info</Button>
            </Tooltip>
        </WithIndicator>

        <WithIndicator label="Unicode and emojis">
            <Tooltip content="Status: ✅ Active • 🔄 Syncing • ⚠️ Warning">
                <Button>Unicode Content</Button>
            </Tooltip>
        </WithIndicator>
    </ExampleSection>
</template>
