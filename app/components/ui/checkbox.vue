<script lang="ts" setup>
import type { ButtonVariantProps } from './button/button-variants'
import { buttonVariants } from './button/button-variants'

type CheckboxModel = boolean
export type CheckboxProps = {
    name: string

    intent?: ButtonVariantProps['intent']
    size?: ButtonVariantProps['size']
    isGrouped?: ButtonVariantProps['isGrouped']
    class?: HTMLAttributes['class']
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
    <CheckboxRoot
        v-model="model"
        :name="props.name"
        :class="variants.outer({ class: cn('w-auto', props.class) })"
    >
        <span :class="variants.inner()">
            <CheckboxIndicator as-child>
                <UiIcon
                    name="check"
                    class="scale-110"
                />
            </CheckboxIndicator>
        </span>
    </CheckboxRoot>
</template>
