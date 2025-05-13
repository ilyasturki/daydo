<script setup lang="ts">
import { capitalCase } from 'change-case'
import type { AcceptableValue, SelectItemSelectEvent } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import type { ButtonVariantProps } from './button/button-variants'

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

    intent?: ButtonVariantProps['intent']
    size?: ButtonVariantProps['size']

    class?: HTMLAttributes['class']
}

const model = defineModel<SelectModel>({ required: true })
const props = withDefaults(defineProps<SelectProps>(), {
    showArrow: false,
})

const isDialogOpen = ref(false)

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
        v-model:open="isDialogOpen"
    >
        <SelectTrigger
            :aria-label="props.label"
            as-child
        >
            <UiButton
                icon="chevron-down"
                icon-size="1.5em"
                icon-position="end"
                :intent="props.intent"
                :size="props.size"
                :class="props.class"
                class="justify-between"
            >
                <SelectValue :placeholder="props.placeholder" />
            </UiButton>
        </SelectTrigger>

        <SelectPortal>
            <SelectContent
                class="min-w-(--reka-select-trigger-width) border-1 border-gray-700 bg-gray-100 shadow-md dark:bg-gray-900"
                position="popper"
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
                    <SelectGroup>
                        <SelectItem
                            v-for="(item, index) in selectItems"
                            :key="index"
                            :value="item.value"
                            as-child
                            @select="onSelectItem($event, item)"
                        >
                            <UiButton
                                :intent="props.intent"
                                :size="props.size"
                                :href="item.link"
                                class="flex w-full justify-between"
                            >
                                <!-- border-none leading-none data-[highlighted]:outline-none -->
                                <SelectItemText>
                                    {{ item.label }}
                                </SelectItemText>
                                <SelectItemIndicator as-child>
                                    <UiIcon
                                        name="check"
                                        size="1.3em"
                                    />
                                </SelectItemIndicator>
                            </UiButton>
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
