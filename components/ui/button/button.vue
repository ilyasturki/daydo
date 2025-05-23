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
    isGrouped?: ButtonVariantProps['isGrouped']

    class?: HTMLAttributes['class']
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

<!-- :class="cn('group h-fit outline-none', props.class)" -->
<template>
    <Primitive
        :v-bind="forwardedProps"
        :as="component"
        :type="type"
        :to="props.href"
        :class="
            buttonVariants({
                intent: props.intent,
                size: props.size,
                isSquared: props.isSquared,
                isGrouped: props.isGrouped,
                class: cn(
                    props.iconPosition === 'end' ? 'flex-row-reverse' : '',
                    props.class,
                ),
            })
        "
        @mouseenter="animateIcon"
    >
        <!-- @click="logger.debug('click')" -->
        <UiIcon
            v-if="props.icon"
            ref="icon"
            :name="props.icon"
            :size="props.iconSize"
        />
        <slot />
    </Primitive>
</template>
