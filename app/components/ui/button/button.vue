<script lang="ts" setup>
import type { PrimitiveProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { Primitive, useForwardProps } from 'reka-ui'

import type { ButtonVariantProps } from './button-variants'
import { NuxtLink } from '#components'
import Icon from '~/components/ui/icon.vue'
import { buttonVariants } from './button-variants'

export type ButtonProps = PrimitiveProps & {
    href?: Link
    external?: boolean

    type?: 'button' | 'submit' | 'reset'

    loading?: boolean

    icon?: string
    iconSize?: string
    iconPosition?: 'start' | 'end'
    iconClass?: HTMLAttributes['class']

    intent?: ButtonVariantProps['intent']
    size?: ButtonVariantProps['size']
    isSquared?: ButtonVariantProps['isSquared']
    isGrouped?: ButtonVariantProps['isGrouped']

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
    return
})

const type = computed(() => (props.href ? undefined : props.type))

const iconRef = useTemplateRef('icon')
function animateIcon(event: MouseEvent | FocusEvent) {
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

<template>
    <Primitive
        v-bind="forwardedProps"
        :as="component"
        :type="type"
        :to="props.href"
        :disabled="props.loading"
        :external="props.external"
        :class="variants.outer({ class: props.class })"
        @mouseenter="(e: MouseEvent) => animateIcon(e)"
        @focusin="(e: FocusEvent) => animateIcon(e)"
    >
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
            <Icon
                v-if="props.loading"
                name="loading"
                :size="props.iconSize"
                :class="props.iconClass"
            />
            <Icon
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
