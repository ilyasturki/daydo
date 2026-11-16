<script lang="ts">
import type { AcceptableValue, SelectItemSelectEvent } from 'reka-ui'
import type { ClassValue } from 'tailwind-variants/lite'
import type { HTMLAttributes } from 'vue'
import { capitalCase } from 'change-case'
import { createContext } from 'reka-ui'
import { Select } from 'reka-ui/namespaced'

import type { MenuVariantProps } from './menu-variants'
import Button from '~/components/ui/button/button.vue'
import Icon from '~/components/ui/icon.vue'
import { menuVariants } from './menu-variants'
import SelectTrigger from './select-trigger.vue'

export const [injectSelectContext, provideSelectContext] = createContext<{
    label?: string
    placeholder: string
    intent?: SelectProps['intent']
    size?: SelectProps['size']
}>('select')

export interface SelectProps {
    items: SelectItem[] | string[]

    label?: string
    placeholder: string
    showArrow?: boolean

    rekaValue?: boolean

    intent?: MenuVariantProps['intent']
    size?: MenuVariantProps['size']

    triggerClass?: ClassValue
}
</script>

<script setup lang="ts">
export interface SelectItem {
    value: string
    label?: string
    link?: Href
}

type SelectModel = string | undefined

const model = defineModel<SelectModel>({ required: true })
const isSelectOpen = defineModel<boolean>('open')
const props = defineProps<SelectProps>()
defineSlots<{
    trigger: (props: { value: string | undefined }) => void
    group: (props: {
        itemVariant: string
        itemInnerVariant: string
        open: () => void
        close: () => void
    }) => void
}>()

provideSelectContext({
    label: props.label,
    placeholder: props.placeholder,
    intent: props.intent,
    size: props.size,
})

const { content, group, itemOuter, itemInner, itemText } = menuVariants({
    intent: props.intent,
    size: props.size,
})

const selectItems = computed<SelectItem[]>(() => {
    return props.items.map((item) => {
        if (typeof item === 'string') {
            return {
                label: capitalCase(item),
                value: item,
            }
        }

        return {
            label: item.label ?? capitalCase(item.value),
            value: item.value,
            link: item.link,
        }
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

const currentValue = computed(() => {
    const selectedItem = selectItems.value.find(
        (item) => item.value === model.value,
    )
    return selectedItem ? selectedItem.label : props.placeholder
})

const triggerValue = computed(() => {
    return props.rekaValue ? undefined : currentValue.value
})

function open() {
    isSelectOpen.value = true
}
function close() {
    isSelectOpen.value = false
}

defineExpose({
    open,
    close,
})
</script>

<template>
    <Select.Root
        v-model="model"
        v-model:open="isSelectOpen"
    >
        <slot
            name="trigger"
            :value="triggerValue"
        >
            <SelectTrigger
                :value="triggerValue"
                :class="triggerClass"
            />
        </slot>

        <Select.Portal>
            <Select.Content
                position="popper"
                align="center"
                side="bottom"
                :side-offset="4"
                :class="content()"
            >
                <Select.Arrow
                    v-if="showArrow"
                    class="text-gray-800"
                />

                <Select.ScrollUpButton :as-child="true">
                    <Button
                        icon="chevron-up"
                        size="xs"
                    />
                </Select.ScrollUpButton>

                <Select.Viewport>
                    <Select.Group :class="group()">
                        <Select.Item
                            v-for="item in selectItems"
                            :key="item.value"
                            :value="item.value"
                            :class="itemOuter()"
                            @select="(e) => onSelectItem(e, item)"
                        >
                            <span :class="itemInner()">
                                <Select.ItemText :class="itemText()">
                                    {{ item.label }}
                                </Select.ItemText>
                                <Select.ItemIndicator :as-child="true">
                                    <Icon
                                        name="check"
                                        class="fixed-h-5 fixed-w-5"
                                    />
                                </Select.ItemIndicator>
                            </span>
                        </Select.Item>
                        <slot
                            name="group"
                            :item-variant="itemOuter()"
                            :item-inner-variant="itemInner()"
                            :open="open"
                            :close="close"
                        />
                    </Select.Group>
                </Select.Viewport>

                <Select.ScrollDownButton :as-child="true">
                    <Button
                        icon="chevron-down"
                        size="xs"
                    />
                </Select.ScrollDownButton>
            </Select.Content>
        </Select.Portal>
    </Select.Root>
</template>
