<script lang="ts" setup>
import {
    buttonVariants,
    type ButtonVariantProps,
} from './button/button-variants'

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
</script>

<template>
    <CheckboxRoot
        v-model="model"
        :name="props.name"
        :class="
            cn(
                buttonVariants({
                    intent: props.intent,
                    size: props.size,
                    isSquared: true,
                    isGrouped: props.isGrouped,
                }),
                'w-auto',
                props.class,
            )
        "
    >
        <CheckboxIndicator>
            <UiIcon
                name="check"
                class="scale-110"
            />
        </CheckboxIndicator>
    </CheckboxRoot>
</template>
