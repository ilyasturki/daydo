<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

// const model = defineModel<string>({ required: true })
interface SelectProps {
    label: string
    placeholder: string

    form?: ButtonVariantProps['form']
    size?: ButtonVariantProps['size']
    variant?: ButtonVariantProps['variant']
    class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<SelectProps>(), {})

const fruit = ref()
const options = ['Apple', 'Banana', 'Blueberry', 'Grapes', 'Pineapple']
</script>

<template>
    <SelectRoot v-model="fruit">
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
            <SelectContent
                class="rounded border-2 bg-gray-50"
                position="popper"
                side="bottom"
                :side-offset="5"
            >
                <SelectScrollUpButton as-child>
                    <UiButton
                        icon="base-icons:chevron-up"
                        size="xs"
                    />
                </SelectScrollUpButton>

                <SelectViewport>
                    <SelectGroup>
                        <SelectItem
                            v-for="(option, index) in options"
                            :key="index"
                            class="flex h-8 cursor-pointer items-center gap-2 ps-8 pe-3 font-medium select-none data-[disabled]:pointer-events-none data-[highlighted]:bg-gray-200 data-[highlighted]:outline-none"
                            :value="option"
                        >
                            <SelectItemIndicator
                                as-child
                                class="absolute left-1"
                            >
                                <UiIcon name="base-icon:check" />
                            </SelectItemIndicator>
                            <SelectItemText>
                                {{ option }}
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

                <SelectArrow
                    class="text-gray-50"
                    fill="currentColor"
                />
            </SelectContent>
        </SelectPortal>
    </SelectRoot>
</template>
