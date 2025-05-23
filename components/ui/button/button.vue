<script lang="ts" setup>
import { NuxtLink } from '#components'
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
    innerClass?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<ButtonProps>(), {
    type: 'button',
    iconPosition: 'start',
})
defineSlots<{ default: unknown }>()

const primitiveProps = reactivePick(
    props,
    'asChild',
    'as',
) satisfies PrimitiveProps
const forwardedProps = useForwardProps(primitiveProps)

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

const iconRef = useTemplateRef('icon')
function animateIcon(event: MouseEvent) {
    iconRef.value?.animate(event)
}
</script>

<template>
    <Primitive
        :v-bind="forwardedProps"
        :as="component"
        :type="type"
        :to="props.href"
        :class="cn('group outline-none', props.class)"
        @mouseenter="animateIcon"
    >
        <span
            :class="
                buttonVariants({
                    intent: props.intent,
                    size: props.size,
                    isSquared: isSquared,
                    class: cn(
                        props.iconPosition === 'end' ? 'flex-row-reverse' : '',
                        props.innerClass,
                    ),
                })
            "
        >
            <UiIcon
                v-if="props.icon"
                ref="icon"
                :name="props.icon"
                :size="props.iconSize"
            />
            <!-- {{ extraClasses }} -->
            <slot />
        </span>
    </Primitive>
</template>
