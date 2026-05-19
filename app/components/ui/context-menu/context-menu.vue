<script setup lang="ts">
import type { ClassValue } from 'tailwind-variants/lite'
import type { HTMLAttributes } from 'vue'
import { ContextMenu } from 'reka-ui/namespaced'

import type { ContextMenuVariantProps } from './context-menu-variants'
import Icon from '~/components/ui/icon.vue'
import { contextMenuVariants } from './context-menu-variants'

export interface SelectContextMenuItem {
    type?: 'select'
    label: string
    icon?: string
    disabled?: boolean
    select?: () => void
}

export interface CheckboxContextMenuItem {
    type: 'checkbox'
    label: string
    checked?: boolean
    icon?: string
    disabled?: boolean
    select?: (isChecked: boolean) => void
}

export interface SeparatorContextMenuItem {
    type: 'separator'
}

export interface LabelContextMenuItem {
    type: 'label'
    label: string
}

export type ContextMenuItem =
    | SelectContextMenuItem
    | CheckboxContextMenuItem
    | SeparatorContextMenuItem
    | LabelContextMenuItem

export interface ContextMenuProps {
    items?: ContextMenuItem[]

    intent?: ContextMenuVariantProps['intent']
    size?: ContextMenuVariantProps['size']
    class?: ClassValue
}

const props = withDefaults(defineProps<ContextMenuProps>(), {
    items: () => [],
})
const emit = defineEmits<{
    checkboxToggle: [item: CheckboxContextMenuItem, isChecked: boolean]
}>()
defineSlots<{ default: void; trigger: void }>()

const {
    content,
    item: itemVariant,
    separator,
    label: labelVariant,
    leftIcon,
} = contextMenuVariants({
    intent: props.intent,
    size: props.size,
})

const contextItems = computed(() => {
    return props.items.map((item, index) => {
        const id = `${item.type || 'select'}-${index}`
        return {
            ...item,
            id,
        }
    })
})
</script>

<template>
    <ContextMenu.Root>
        <ContextMenu.Trigger :as-child="true">
            <slot name="trigger" />
        </ContextMenu.Trigger>

        <ContextMenu.Portal>
            <ContextMenu.Content
                v-if="contextItems.length > 0"
                :side-offset="4"
                :class="content({ class: props.class })"
            >
                <template
                    v-for="item in contextItems"
                    :key="item.id"
                >
                    <ContextMenu.Separator
                        v-if="item.type === 'separator'"
                        :class="separator()"
                    />

                    <ContextMenu.Label
                        v-else-if="item.type === 'label'"
                        :class="labelVariant()"
                    >
                        {{ item.label }}
                    </ContextMenu.Label>

                    <ContextMenu.CheckboxItem
                        v-else-if="item.type === 'checkbox'"
                        :model-value="item.checked"
                        :disabled="item.disabled"
                        :class="itemVariant()"
                        @update:model-value="
                            (isChecked) => {
                                item.select?.(isChecked)
                                emit('checkboxToggle', item, isChecked)
                            }
                        "
                    >
                        <ContextMenu.ItemIndicator :as-child="true">
                            <Icon
                                v-if="item.checked"
                                name="check"
                                :class="leftIcon()"
                            />
                        </ContextMenu.ItemIndicator>
                        {{ item.label }}
                    </ContextMenu.CheckboxItem>

                    <ContextMenu.Item
                        v-else
                        :disabled="item.disabled"
                        :class="itemVariant()"
                        @select="item.select"
                    >
                        <Icon
                            v-if="item.icon"
                            :name="item.icon"
                            :class="leftIcon()"
                        />
                        {{ item.label }}
                    </ContextMenu.Item>
                </template>
            </ContextMenu.Content>
        </ContextMenu.Portal>
    </ContextMenu.Root>
</template>
