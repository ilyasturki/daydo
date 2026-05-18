<script setup lang="ts">
import type { DropdownMenuRootEmits, DropdownMenuRootProps } from 'reka-ui'
import type { ButtonHTMLAttributes, HTMLAttributes } from 'vue'
import type { ClassValue } from 'tailwind-variants/lite'
import { capitalCase } from 'change-case'
import { useForwardPropsEmits } from 'reka-ui'
import { DropdownMenu } from 'reka-ui/namespaced'
import { reactivePick } from '@vueuse/core'

import type { ButtonProps } from './button/button.vue'
import type { MenuVariantProps } from './select/menu-variants'
import Button from '~/components/ui/button/button.vue'
import Icon from '~/components/ui/icon.vue'
import { menuVariants } from './select/menu-variants'

export type DropdownMenuItemType = 'select' | 'submenu'
export interface DropdownMenuItem {
    type?: DropdownMenuItemType
    value: string
    label?: string
    icon?: string
    select: () => void
}

export type DropdownMenuProps = DropdownMenuRootProps & {
    items: DropdownMenuItem[]

    triggerLabel?: string
    triggerAriaLabel?: string
    trigger?: ButtonProps & ButtonHTMLAttributes

    intent?: MenuVariantProps['intent']
    size?: MenuVariantProps['size']
    menuClass?: ClassValue
}

const props = withDefaults(defineProps<DropdownMenuProps>(), {})
const emit = defineEmits<DropdownMenuRootEmits>()

const rootProps = reactivePick(
    props,
    'defaultOpen',
    'modal',
    'open',
) satisfies DropdownMenuRootProps

const forwarded = useForwardPropsEmits(rootProps, emit)

const { content, group, itemOuter, itemInner } = menuVariants({
    intent: props.intent,
    size: props.size,
})

const dropdownItems = computed(() => {
    return props.items.map((item) => {
        return {
            type: item.type ?? 'select',
            label: item.label ?? capitalCase(item.value),
            ...item,
        }
    })
})

const isThereAnyIcon = computed(() => {
    return props.items.some((item) => item.icon)
})
</script>

<template>
    <DropdownMenu.Root v-bind="forwarded">
        <DropdownMenu.Trigger
            :as-child="true"
            :aria-label="triggerAriaLabel"
        >
            <Button
                :intent="props.intent"
                :size="props.size"
                v-bind="props.trigger"
            >
                {{ triggerLabel }}
            </Button>
        </DropdownMenu.Trigger>

        <DropdownMenu.Portal>
            <DropdownMenu.Content
                :side-offset="4"
                :class="content({ class: props.menuClass })"
            >
                <DropdownMenu.Group :class="group()">
                    <DropdownMenu.Item
                        v-for="item in dropdownItems"
                        :key="item.value"
                        :value="item.value"
                        :class="itemOuter()"
                        @select="item.select"
                    >
                        <span :class="itemInner({ class: 'justify-start' })">
                            <Icon
                                v-if="isThereAnyIcon"
                                :name="item.icon || ''"
                            />
                            {{ item.label }}
                        </span>
                    </DropdownMenu.Item>
                </DropdownMenu.Group>
            </DropdownMenu.Content>
        </DropdownMenu.Portal>
    </DropdownMenu.Root>
</template>
