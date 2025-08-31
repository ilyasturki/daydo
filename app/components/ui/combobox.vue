<script setup lang="ts">
import { capitalCase } from 'change-case'
import { Combobox } from 'reka-ui/namespaced'

import Button from '~/components/ui/button/button.vue'
import Icon from '~/components/ui/icon.vue'

type ComboboxModel = string | undefined
export interface ComboboxProps {
    placeholder: string
    items: ComboboxItem[] | string[]
}

export interface ComboboxItem {
    value: string
    label?: string
}
const model = defineModel<ComboboxModel>({ required: true })
const props = withDefaults(defineProps<ComboboxProps>(), {})

const options = computed<ComboboxItem[]>(() => {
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
</script>

<template>
    <Combobox.Root
        v-model="model"
        class="relative"
    >
        <Combobox.Anchor
            class="inline-flex fixed-h-10 items-center justify-between gap-1 border bg-gray-50 pr-1 pl-3 leading-none hover:bg-gray-100"
        >
            <Combobox.Input
                class="h-full placeholder-gray-400 outline-none"
                :placeholder="props.placeholder"
            />
            <Combobox.Trigger :as-child="true">
                <Button
                    icon="chevron-down"
                    icon-size="1.5em"
                    intent="link"
                    size="sm"
                />
            </Combobox.Trigger>
        </Combobox.Anchor>

        <Combobox.Content class="z-10 mt-1 overflow-hidden border bg-gray-50">
            <Combobox.Viewport>
                <Combobox.Empty class="py-2 text-center" />

                <Combobox.Group>
                    <Combobox.Item
                        v-for="option in options"
                        :key="option.value"
                        :value="option.value"
                        class="flex h-10 items-center justify-between px-3 leading-none select-none data-[highlighted]:bg-gray-200"
                    >
                        <span>
                            {{ option.label }}
                        </span>

                        <Combobox.ItemIndicator :as-child="true">
                            <Icon name="check" />
                        </Combobox.ItemIndicator>
                    </Combobox.Item>
                </Combobox.Group>
            </Combobox.Viewport>
        </Combobox.Content>
    </Combobox.Root>
</template>
