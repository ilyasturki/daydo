<script lang="ts" setup>
import type { ClassValue } from 'tailwind-variants/lite'
import type { HTMLAttributes } from 'vue'

import type { ButtonVariantProps } from '~/components/ui/button/button-variants'
import { NuxtLink } from '#components'
import { buttonVariants } from '~/components/ui/button/button-variants'
import Icon from '~/components/ui/icon.vue'

export interface ButtonAnchorProps {
    href: Href
    external?: boolean

    icon?: string
    iconSize?: string
    iconPosition?: 'start' | 'end'
    iconClass?: ClassValue

    intent?: ButtonVariantProps['intent']
    size?: ButtonVariantProps['size']
    isSquared?: ButtonVariantProps['isSquared']
    isGrouped?: ButtonVariantProps['isGrouped']

    class?: ClassValue
    innerClass?: ClassValue
}

const props = withDefaults(defineProps<ButtonAnchorProps>(), {
    iconPosition: 'start',
})
defineSlots<{ default: () => void }>()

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
    <NuxtLink
        :to="props.href"
        :external="props.external"
        :class="variants.outer({ class: props.class })"
        @mouseenter="animateIcon"
        @focusin="animateIcon"
    >
        <span
            :class="
                variants.inner({
                    class: [
                        props.iconPosition === 'end' ? 'flex-row-reverse' : '',
                        props.innerClass,
                    ],
                })
            "
        >
            <Icon
                v-if="props.icon"
                ref="icon"
                :name="props.icon"
                :size="props.iconSize"
                :class="props.iconClass"
            />
            <slot />
        </span>
    </NuxtLink>
</template>
