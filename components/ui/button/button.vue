<script lang="ts" setup>
import { NuxtLink } from '#components'
import type { HTMLAttributes } from 'vue'
import { useForwardProps, type PrimitiveProps } from 'reka-ui'
import { buttonVariants, type ButtonVariantProps } from './button-variants'

export type ButtonProps = PrimitiveProps & {
    href?: Link
    type?: 'button' | 'submit' | 'reset'
    icon?: string
    iconSize?: string
    iconPosition?: 'start' | 'end'

    intent?: ButtonVariantProps['intent']
    size?: ButtonVariantProps['size']
    isSquared?: ButtonVariantProps['isSquared']

    class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<ButtonProps>(), {
    type: 'button',
    iconPosition: 'start',
})
defineSlots<{ default: unknown }>()

const forwardedProps = useForwardProps(reactivePick(props, 'asChild', 'as'))

const defaultComponent = computed(() => {
    return props.href ? NuxtLink : 'button'
})
const component = computed(() => {
    if (!(forwardedProps.value.as && forwardedProps.value.asChild)) {
        return defaultComponent.value
    }
    // If primitive passed, then the props will be used as the component
})

const type = computed(() => (props.href ? undefined : props.type))

// const slots = useSlots()
// const isSquared = computed(() => {
//     if (props.isSquared !== null && props.isSquared !== undefined) {
//         return props.isSquared
//     }

//     if (props.icon !== undefined && !hasDefaultSlots) {
//         return true
//     }

//     return false
// })
</script>

<template>
    <Primitive
        :v-bind="forwardedProps"
        :as="component"
        :type="type"
        :to="props.href"
        :class="
            cn(
                buttonVariants({
                    intent: props.intent,
                    size: props.size,
                    isSquared: isSquared,
                }),
                props.class,
            )
        "
    >
        <UiIcon
            v-if="props.icon && props.iconPosition === 'start'"
            :name="props.icon"
            :size="props.iconSize"
        />
        <slot />
        <UiIcon
            v-if="props.icon && props.iconPosition === 'end'"
            :name="props.icon"
            :size="props.iconSize"
        />
    </Primitive>
</template>
