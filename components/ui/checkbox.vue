<script lang="ts" setup>
import type { HTMLAttributes } from 'vue'

type CheckboxModel = boolean
type CheckboxProps = {
    name: string

    intent?: ButtonVariantProps['intent']
    size?: ButtonVariantProps['size']

    class?: HTMLAttributes['class']
}
const props = withDefaults(defineProps<CheckboxProps>(), {})

const model = defineModel<CheckboxModel>({ required: true })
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
                class="text-grass9 h-5 w-5 scale-110"
            />
        </CheckboxIndicator>
    </CheckboxRoot>
</template>
