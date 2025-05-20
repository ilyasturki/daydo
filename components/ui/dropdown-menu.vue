<script setup lang="ts">
import { useForwardPropsEmits } from 'reka-ui'
import type { ButtonProps } from './button/button.vue'
import type { DropdownMenuRootEmits, DropdownMenuRootProps } from 'reka-ui'
import { menuVariants, type MenuVariantProps } from './select/menu-variants'

export type DropdownMenuItem = {
    value: string
    label?: string
    select: () => void
}

export type DropdownMenuProps = DropdownMenuRootProps & {
    items: DropdownMenuItem[]

    triggerLabel?: string
    triggerAriaLabel?: string
    trigger?: ButtonProps & HTMLAttributes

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

const {
    content,
    group,
    item: itemVariants,
} = menuVariants({
    intent: props.intent,
    size: props.size,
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
                        v-for="item in props.items"
                        :key="item.value"
                        :value="item.value"
                        :class="itemVariants()"
                        @select="item.select"
                    >
                        {{ item.label }}
                    </DropdownMenuItem>
                </DropdownMenuGroup>
            </DropdownMenuContent>
        </DropdownMenuPortal>
    </DropdownMenuRoot>
</template>
