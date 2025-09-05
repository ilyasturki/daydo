<script lang="ts" setup>
import { capitalCase } from 'change-case'

import type {
    CheckboxContextMenuItem,
    ContextMenuItem,
} from '~/components/ui/context-menu/context-menu.vue'
import { logger } from '~~/shared/utils/logger'
import { contextMenuVariants } from '~/components/ui/context-menu/context-menu-variants'
import ContextMenu from '~/components/ui/context-menu/context-menu.vue'
import { typedObjectKeys } from '~/utils/utils'
import ExampleSection from './components/example-section.vue'

const basicItems: ContextMenuItem[] = [
    {
        label: 'Copy',
        icon: 'ph:copy',
        select: () => logger.log('Copied to clipboard!'),
    },
    {
        label: 'Paste',
        icon: 'ph:clipboard',
        select: () => logger.log('Pasted from clipboard!'),
    },
    {
        type: 'separator',
    },
    {
        label: 'Delete',
        icon: 'ph:trash',
        select: () => logger.log('Item deleted!'),
    },
]

const itemTypesItems = ref<ContextMenuItem[]>([
    {
        type: 'label',
        label: 'Actions',
    },
    {
        label: 'Edit',
        icon: 'ph:pencil',
        select: () => logger.log('Edit action'),
    },
    {
        label: 'Duplicate',
        icon: 'ph:copy',
        select: () => logger.log('Duplicate action'),
    },
    {
        type: 'separator',
    },
    {
        type: 'label',
        label: 'Options',
    },
    {
        type: 'checkbox',
        label: 'Enable Notifications',
        checked: true,
        select: () => logger.log('Notifications toggled'),
    },
    {
        type: 'checkbox',
        label: 'Auto Save',
        checked: false,
        select: () => logger.log('Auto save toggled'),
    },
])
function handleCheckboxToggle(
    item: CheckboxContextMenuItem,
    isChecked: boolean,
) {
    itemTypesItems.value = itemTypesItems.value.map((i) => {
        if (i.type === 'checkbox' && i.label === item.label) {
            return { ...i, checked: isChecked }
        }
        return i
    })
}

const disabledItems: ContextMenuItem[] = [
    {
        label: 'Available Action',
        icon: 'ph:check',
        select: () => logger.log('Available action executed'),
    },
    {
        label: 'Disabled Action',
        icon: 'ph:x',
        disabled: true,
        select: () => logger.log('This should not show'),
    },
    {
        type: 'separator',
    },
    {
        label: 'Another Available',
        select: () => logger.log('Another available action'),
    },
]
</script>

<template>
    <ExampleSection name="default">
        <ContextMenu :items="basicItems">
            <template #trigger>
                <div
                    class="select-none rounded-lg border border-gray-300 bg-gray-50 p-6 dark:border-gray-700 dark:bg-gray-800"
                >
                    <p class="text-center text-gray-600 dark:text-gray-400">
                        Right-click me to open context menu
                    </p>
                </div>
            </template>
        </ContextMenu>
    </ExampleSection>

    <ExampleSection name="types">
        <ContextMenu
            :items="itemTypesItems"
            @checkbox-toggle="
                (item, isChecked) => handleCheckboxToggle(item, isChecked)
            "
        >
            <template #trigger>
                <div
                    class="select-none rounded-lg border border-blue-300 bg-blue-50 p-6 dark:border-blue-700 dark:bg-blue-900/20"
                >
                    <p class="text-center text-blue-600 dark:text-blue-400">
                        Different item types (labels and checkboxes)
                    </p>
                </div>
            </template>
        </ContextMenu>
    </ExampleSection>

    <ExampleSection name="intents">
        <ContextMenu
            v-for="intent in typedObjectKeys(
                contextMenuVariants.variants.intent,
            )"
            :key="intent"
            :items="basicItems"
            :intent="intent"
        >
            <template #trigger>
                <div
                    class="select-none rounded-lg border border-gray-300 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-800"
                >
                    <p class="text-center text-sm">
                        {{ capitalCase(intent) }} Intent
                    </p>
                </div>
            </template>
        </ContextMenu>
    </ExampleSection>

    <ExampleSection name="sizes">
        <ContextMenu
            v-for="size in typedObjectKeys(contextMenuVariants.variants.size)"
            :key="size"
            :items="basicItems"
            :size="size"
        >
            <template #trigger>
                <div
                    class="select-none rounded-lg border border-gray-300 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-800"
                >
                    <p class="text-center text-sm uppercase">{{ size }} Size</p>
                </div>
            </template>
        </ContextMenu>
    </ExampleSection>

    <ExampleSection name="edge cases">
        <ContextMenu :items="disabledItems">
            <template #trigger>
                <div
                    class="select-none rounded-lg border border-orange-300 bg-orange-50 p-4 dark:border-orange-700 dark:bg-orange-900/20"
                >
                    <p
                        class="text-center text-sm text-orange-600 dark:text-orange-400"
                    >
                        Disabled items
                    </p>
                </div>
            </template>
        </ContextMenu>

        <ContextMenu :items="[]">
            <template #trigger>
                <div
                    class="select-none rounded-lg border border-red-300 bg-red-50 p-4 dark:border-red-700 dark:bg-red-900/20"
                >
                    <p
                        class="text-center text-sm text-red-600 dark:text-red-400"
                    >
                        Empty menu (fallback slot)
                    </p>
                </div>
            </template>
            <template #default>
                <div class="p-2 text-sm text-gray-500">No items available</div>
            </template>
        </ContextMenu>
    </ExampleSection>
</template>
