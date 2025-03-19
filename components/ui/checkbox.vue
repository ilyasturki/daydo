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
