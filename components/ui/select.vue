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

    form?: ButtonVariantProps['form']
    size?: ButtonVariantProps['size']
    variant?: ButtonVariantProps['variant']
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
                        variant: props.variant,
                        size: props.size,
                        form: props.form,
                    }),
                    props.class,
                )
            "
        >
            <SelectValue :placeholder="props.placeholder" />
            <UiIcon name="base-icon:chevron-down" />
        </SelectTrigger>

        <SelectPortal>
            <Transition
                name="fade"
                leave-active-class="motion-opacity-out-0 motion-duration-300"
            >
                <SelectContent
                    class="min-w-(--reka-select-trigger-width) motion-opacity-in-0 rounded border-2 bg-gray-50 motion-duration-500"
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
                                class="flex h-8 cursor-pointer items-center gap-2 ps-8 pe-3 font-medium select-none data-[disabled]:pointer-events-none data-[highlighted]:bg-gray-200 data-[highlighted]:outline-none"
                                :value="item.value"
                            >
                                <SelectItemIndicator
                                    as-child
                                    class="absolute left-1"
                                >
                                    <UiIcon name="base-icon:check" />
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
            </Transition>
        </SelectPortal>
    </SelectRoot>
</template>
