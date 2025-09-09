<script lang="ts" setup>
import type { HTMLAttributes } from 'vue'

import type { ButtonVariantProps } from './button-variants'
import Icon from '~/components/ui/icon.vue'
import { buttonVariants } from './button-variants'

export interface ButtonProps {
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
defineSlots<{ default: [] }>()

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
    <button
        :type="props.type"
        :disabled="props.loading"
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
    </button>
</template>
