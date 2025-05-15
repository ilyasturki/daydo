<script setup lang="ts">
import { capitalCase } from 'change-case'
import type {
    AcceptableValue,
    SelectItemSelectEvent,
    SelectRootProps,
} from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { type ButtonVariantProps } from './button/button-variants'

export type SelectItem = {
    value: string
    label?: string
    link?: Link
}

type SelectModel = string | undefined
export type SelectProps = {
    label?: string
    placeholder: string

    items: SelectItem[] | string[]

    showArrow?: boolean

    root?: SelectRootProps

    intent?: ButtonVariantProps['intent']
    size?: ButtonVariantProps['size']

    class?: HTMLAttributes['class']
}

const model = defineModel<SelectModel>({ required: true })
const props = withDefaults(defineProps<SelectProps>(), {
    showArrow: false,
})

const selectItems = computed<SelectItem[]>(() => {
    return props.items.map((item) => {
        if (typeof item === 'string') {
            return {
                label: capitalCase(item),
                value: item,
            }
        }

        if (item.label === undefined) {
            item.label = capitalCase(item.value)
        }

        return item
    })
})

function onSelectItem(
    event: SelectItemSelectEvent<AcceptableValue>,
    item: SelectItem,
) {
    if (item.link) {
        // Prevent the default select action if the item is a link
        // and we want to navigate to an other item
        if (item.value !== model.value) {
            event.preventDefault()
        }

        // navigateTo doesn't work by default
        navigateTo(item.link)
    }
}

const selectVariants = tv({
    slots: {
        content: ['min-w-[calc(var(--reka-select-trigger-width)+32px)]'],
        group: 'mx-4 mb-4 shadow-lg',
        item: [
            'flex w-full items-center justify-between',
            'whitespace-nowrap select-none',
            'disabled:pointer-events-none',
            'focus-visible:outline-none',
            'relative',

            'transition-colors',
            'rounded-sm font-semibold',
        ],
    },
    defaultVariants: {
        intent: 'outline',
        size: 'md',
    },
    variants: {
        intent: {
            outline: {
                item: [
                    'border-2 shadow-brutal',

                    // LIGHT
                    'border-gray-800 bg-gray-50 text-gray-950 shadow-gray-800 data-[highlighted]:bg-gray-200',

                    // DARK
                    'dark:border-gray-400 dark:bg-gray-600 dark:text-gray-200 dark:shadow-gray-300 dark:data-[highlighted]:border-gray-500 dark:data-[highlighted]:bg-gray-700',

                    // ACTIVE
                    'active:translate-[3px] active:shadow-none',

                    'not-first:rounded-t-none not-last:rounded-b-none not-last:border-b-0',
                ],
            },
        },
        size: {
            md: {
                item: 'h-fixed-10 gap-1 px-2 text-base',
            },
        },
    },
})

const { content, group, item: itemVariants } = selectVariants()
</script>

<template>
    <SelectRoot
        v-model="model"
        v-bind="props.root"
    >
        <SelectTrigger
            :aria-label="props.label"
            as-child
        >
            <UiButton
                icon="chevron-down"
                icon-size="1.8em"
                icon-position="end"
                :intent="props.intent"
                :size="props.size"
                :class="cn(props.class, 'justify-between')"
            >
                <SelectValue :placeholder="props.placeholder" />
            </UiButton>
        </SelectTrigger>

        <SelectPortal>
            <SelectContent
                :class="content()"
                position="popper"
                align="center"
                side="bottom"
                :side-offset="4"
            >
                <SelectArrow
                    v-if="showArrow"
                    class="text-gray-800"
                />

                <SelectScrollUpButton as-child>
                    <UiButton
                        icon="chevron-up"
                        size="xs"
                    />
                </SelectScrollUpButton>

                <SelectViewport>
                    <SelectGroup :class="group()">
                        <SelectItem
                            v-for="(item, index) in selectItems"
                            :key="index"
                            :value="item.value"
                            :class="itemVariants()"
                            @select="onSelectItem($event, item)"
                        >
                            <SelectItemText>
                                {{ item.label }}
                            </SelectItemText>
                            <SelectItemIndicator as-child>
                                <UiIcon
                                    name="check"
                                    size="1.3em"
                                />
                            </SelectItemIndicator>
                        </SelectItem>
                    </SelectGroup>
                </SelectViewport>

                <SelectScrollDownButton as-child>
                    <UiButton
                        icon="chevron-down"
                        size="xs"
                    />
                </SelectScrollDownButton>
            </SelectContent>
        </SelectPortal>
    </SelectRoot>
</template>
