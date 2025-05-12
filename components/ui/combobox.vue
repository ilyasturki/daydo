<script setup lang="ts">
import { capitalCase } from 'change-case'
import type { HTMLAttributes } from 'vue'

type ComboboxModel = string | undefined
export type ComboboxProps = {
    placeholder: string
    items: ComboboxItem[] | string[]

    class?: HTMLAttributes['class']
}

export type ComboboxItem = {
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
    <ComboboxRoot
        v-model="model"
        class="relative"
    >
        <ComboboxAnchor
            class="inline-flex h-fixed-10 items-center justify-between gap-1 border bg-primary-50 pr-1 pl-3 leading-none hover:bg-primary-100"
        >
            <ComboboxInput
                class="h-full placeholder-primary-400 outline-none"
                :placeholder="props.placeholder"
            />
            <ComboboxTrigger as-child>
                <UiButton
                    icon="chevron-down"
                    icon-size="1.5em"
                    intent="ghost"
                    size="sm"
                />
            </ComboboxTrigger>
        </ComboboxAnchor>

        <ComboboxContent class="z-10 mt-1 overflow-hidden border bg-primary-50">
            <ComboboxViewport>
                <ComboboxEmpty class="py-2 text-center" />

                <ComboboxGroup>
                    <ComboboxItem
                        v-for="option in options"
                        :key="option.value"
                        :value="option.value"
                        class="flex h-10 items-center justify-between px-3 leading-none select-none data-[highlighted]:bg-primary-200"
                    >
                        <span>
                            {{ option.label }}
                        </span>

                        <ComboboxItemIndicator as-child>
                            <UiIcon name="check" />
                        </ComboboxItemIndicator>
                    </ComboboxItem>
                </ComboboxGroup>
            </ComboboxViewport>
        </ComboboxContent>
    </ComboboxRoot>
</template>
