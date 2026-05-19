<script lang="ts" setup>
import type { ClassValue } from 'tailwind-variants/lite'
import type { HTMLAttributes } from 'vue'
import { Checkbox } from 'reka-ui/namespaced'

import type { ButtonVariantProps } from './button/button-variants'
import Icon from '~/components/ui/icon.vue'
import { buttonVariants } from './button/button-variants'

type CheckboxModel = boolean
export interface CheckboxProps {
    name: string

    intent?: ButtonVariantProps['intent']
    size?: ButtonVariantProps['size']
    isGrouped?: ButtonVariantProps['isGrouped']
    class?: ClassValue
}

const model = defineModel<CheckboxModel>({ required: true })
const props = withDefaults(defineProps<CheckboxProps>(), {})

const emit = defineEmits<{
    check: []
    uncheck: []
}>()

watch(model, (value) => {
    if (value === true) {
        emit('check')
    } else if (value === false) {
        emit('uncheck')
    }
})

const variants = computed(() =>
    buttonVariants({
        intent: props.intent,
        size: props.size,
        isSquared: true,
        isGrouped: props.isGrouped,
    }),
)
</script>

<template>
    <Checkbox.Root
        v-model="model"
        :name="props.name"
        :class="variants.outer({ class: ['w-auto', props.class] })"
    >
        <span :class="variants.inner()">
            <Checkbox.Indicator :as-child="true">
                <Icon
                    name="check"
                    class="scale-110"
                />
            </Checkbox.Indicator>
        </span>
    </Checkbox.Root>
</template>
