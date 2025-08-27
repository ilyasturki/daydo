<script lang="ts" setup>
import type { PrimitiveProps } from 'reka-ui'
import { NuxtLink } from '#components'
import { useForwardProps } from 'reka-ui'

import type { ButtonVariantProps } from './button-variants'
import { buttonVariants } from './button-variants'

export type ButtonProps = PrimitiveProps & {
    href?: Link
    type?: 'button' | 'submit' | 'reset'
    icon?: string
    iconSize?: string
    iconPosition?: 'start' | 'end'
    iconClass?: HTMLAttributes['class']
    loading?: boolean

    intent?: ButtonVariantProps['intent']
    size?: ButtonVariantProps['size']
    isSquared?: ButtonVariantProps['isSquared']
    isGrouped?: ButtonVariantProps['isGrouped']

    outerClass?: HTMLAttributes['class']
    innerClass?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<ButtonProps>(), {
    type: 'button',
    iconPosition: 'start',
    loading: false,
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

const variants = computed(() =>
    buttonVariants({
        intent: props.intent,
        size: props.size,
        isSquared: props.isSquared,
        isGrouped: props.isGrouped,
    }),
)
</script>

<!-- :class="cn('group h-fit outline-none', props.class)" -->
<template>
    <Primitive
        :v-bind="forwardedProps"
        :as="component"
        :type="type"
        :to="props.href"
        :class="variants.outer({ class: props.outerClass })"
        :disabled="props.loading"
        @mouseenter="animateIcon"
    >
        <!-- @click="logger.debug('click')" -->
        <span
            :class="
                variants.inner({
                    class: cn(
                        props.iconPosition === 'end' ? 'flex-row-reverse' : '',
                        props.innerClass,
                    ),
                })
            "
        >
            <UiIcon
                v-if="props.loading"
                name="loading"
                :size="props.iconSize"
                :class="props.iconClass"
            />
            <UiIcon
                v-else-if="props.icon"
                ref="icon"
                :name="props.icon"
                :size="props.iconSize"
                :class="props.iconClass"
            />
            <slot />
        </span>
    </Primitive>
</template>
