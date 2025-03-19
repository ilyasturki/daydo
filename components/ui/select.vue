<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

type SelectItem = {
    label: string
    value: string
}

type SelectModel = string | undefined
type SelectProps = {
    label: string
    placeholder: string

    items: SelectItem[] | string[]

    showArrow?: boolean

    size?: ButtonVariantProps['size']
    intent?: ButtonVariantProps['intent']

    class?: HTMLAttributes['class']
}

const model = defineModel<SelectModel>({ required: true })
const props = withDefaults(defineProps<SelectProps>(), {
    showArrow: false,
})

const selectItems = computed(() => {
    return props.items.map((item) => {
        if (typeof item === 'string') {
            return {
                label: item,
                value: item,
            }
        }

        return item
    })
})
</script>

<template>
    <SelectRoot v-model="model">
        <SelectTrigger
            :aria-label="props.label"
            :class="
                cn(
                    buttonVariants({
                        intent: props.intent,
                        size: props.size,
                    }),
                    props.class,
                )
            "
        >
            <SelectValue :placeholder="props.placeholder" />
            <UiIcon name="base-icon:chevron-down" />
        </SelectTrigger>

        <SelectPortal>
            <SelectContent
                class="min-w-(--reka-select-trigger-width) rounded border-2 bg-gray-50 shadow-sm dark:border-gray-300 dark:bg-gray-500"
                position="popper"
                side="bottom"
                :side-offset="5"
            >
                <SelectArrow
                    v-if="showArrow"
                    class="text-gray-800"
                />

                <SelectScrollUpButton as-child>
                    <UiButton
                        icon="base-icons:chevron-up"
                        size="xs"
                    />
                </SelectScrollUpButton>

                <SelectViewport>
                    <SelectGroup>
                        <SelectItem
                            v-for="(item, index) in selectItems"
                            :key="index"
                            class="flex h-8 cursor-pointer items-center gap-2 ps-8 pe-3 font-medium select-none data-[disabled]:pointer-events-none data-[highlighted]:bg-gray-200 data-[highlighted]:outline-none dark:data-[highlighted]:bg-gray-600"
                            :value="item.value"
                        >
                            <SelectItemIndicator
                                as-child
                                class="absolute left-2"
                            >
                                <UiIcon
                                    name="base-icon:check"
                                    size="1em"
                                />
                            </SelectItemIndicator>
                            <SelectItemText>
                                {{ item.label }}
                            </SelectItemText>
                        </SelectItem>
                    </SelectGroup>
                </SelectViewport>

                <SelectScrollDownButton as-child>
                    <UiButton
                        icon="base-icons:chevron-down"
                        size="xs"
                    />
                </SelectScrollDownButton>
            </SelectContent>
        </SelectPortal>
    </SelectRoot>
</template>
