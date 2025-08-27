<script setup lang="ts">
import type { ButtonProps } from '~/components/ui/button/button.vue'
import type {
    AcceptableValue,
    SelectItemSelectEvent,
    SelectRootProps,
} from 'reka-ui'
import { capitalCase } from 'change-case'

import type { MenuVariantProps } from './menu-variants'
import { menuVariants } from './menu-variants'

export type SelectItem = {
    value: string
    label?: string
    link?: Link
}

type SelectModel = string | undefined
export type SelectProps = {
    items: SelectItem[] | string[]

    label?: string
    placeholder: string
    showArrow?: boolean

    root?: SelectRootProps
    trigger?: ButtonProps & HTMLAttributes

    intent?: MenuVariantProps['intent']
    size?: MenuVariantProps['size']
    class?: HTMLAttributes['class']
}

const model = defineModel<SelectModel>({ required: true })
const props = withDefaults(defineProps<SelectProps>(), {
    showArrow: false,
})

const { content, group, itemOuter, itemInner } = menuVariants({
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
                :inner-class="cn(props.class, 'justify-between')"
                v-bind="props.trigger"
            >
                <SelectValue :placeholder="props.placeholder" />
            </UiButton>
        </SelectTrigger>

        <SelectPortal>
            <SelectContent
                position="popper"
                align="center"
                side="bottom"
                :side-offset="4"
                :class="content()"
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
                            :class="itemOuter()"
                            @select="onSelectItem($event, item)"
                        >
                            <span :class="itemInner()">
                                <SelectItemText>
                                    {{ item.label }}
                                </SelectItemText>
                                <SelectItemIndicator as-child>
                                    <UiIcon
                                        name="check"
                                        size="1.3em"
                                    />
                                </SelectItemIndicator>
                            </span>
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
