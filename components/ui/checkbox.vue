<script lang="ts" setup>
import type { HTMLAttributes } from 'vue'

type CheckboxModel = boolean
type CheckboxProps = {
    name: string

    intent?: ButtonVariantProps['intent']
    size?: ButtonVariantProps['size']

    class?: HTMLAttributes['class']
}

const model = defineModel<CheckboxModel>({ required: true })
const props = withDefaults(defineProps<CheckboxProps>(), {})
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
                }),
                props.class,
            )
        "
    >
        <CheckboxIndicator>
            <UiIcon
                name="base-icon:check"
                class="scale-110"
            />
        </CheckboxIndicator>
    </CheckboxRoot>
</template>
