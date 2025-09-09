<script lang="ts" setup>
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
    iconClass?: HTMLAttributes['class']

    intent?: ButtonVariantProps['intent']
    size?: ButtonVariantProps['size']
    isSquared?: ButtonVariantProps['isSquared']
    isGrouped?: ButtonVariantProps['isGrouped']

    class?: HTMLAttributes['class']
    innerClass?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<ButtonAnchorProps>(), {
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
    <NuxtLink
        :to="props.href"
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
