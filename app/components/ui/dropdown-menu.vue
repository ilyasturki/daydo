<script setup lang="ts">
import type { DropdownMenuRootEmits, DropdownMenuRootProps } from 'reka-ui'
import type { ButtonHTMLAttributes } from 'vue'
import { capitalCase } from 'change-case'
import { useForwardPropsEmits } from 'reka-ui'

import type { ButtonProps } from './button/button.vue'
import type { MenuVariantProps } from './select/menu-variants'
import { menuVariants } from './select/menu-variants'

export type DropdownMenuItemType = 'select' | 'submenu'
export type DropdownMenuItem = {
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
    menuClass?: HTMLAttributes['class']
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
    <DropdownMenuRoot v-bind="forwarded">
        <DropdownMenuTrigger
            as-child
            :aria-label="triggerAriaLabel"
        >
            <UiButton
                :intent="props.intent"
                :size="props.size"
                v-bind="props.trigger"
            >
                {{ triggerLabel }}
            </UiButton>
        </DropdownMenuTrigger>

        <DropdownMenuPortal>
            <DropdownMenuContent
                :side-offset="4"
                :class="content({ class: props.menuClass })"
            >
                <DropdownMenuGroup :class="group()">
                    <DropdownMenuItem
                        v-for="item in dropdownItems"
                        :key="item.value"
                        :value="item.value"
                        :class="itemOuter()"
                        @select="item.select"
                    >
                        <span :class="itemInner({ class: 'justify-start' })">
                            <UiIcon
                                v-if="isThereAnyIcon"
                                :name="item.icon || ''"
                            />
                            {{ item.label }}
                        </span>
                    </DropdownMenuItem>
                </DropdownMenuGroup>
            </DropdownMenuContent>
        </DropdownMenuPortal>
    </DropdownMenuRoot>
</template>
