<script lang="ts" setup>
import type { HTMLAttributes } from 'vue'

import type { AnchorVariantProps } from './anchor-variants'
import { NuxtLink } from '#components'
import Icon from '~/components/ui/icon.vue'
import { anchorVariants } from './anchor-variants'

export interface AnchorProps {
    href: Href
    external?: boolean

    icon?: string
    iconSize?: string
    iconPosition?: 'start' | 'end'
    iconClass?: HTMLAttributes['class']

    intent?: AnchorVariantProps['intent']
    size?: AnchorVariantProps['size']

    class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<AnchorProps>(), {
    iconPosition: 'start',
})
defineSlots<{ default: [] }>()

const iconRef = useTemplateRef('icon')
function animateIcon(event: MouseEvent | FocusEvent) {
    iconRef.value?.animate(event)
}
</script>

<template>
    <NuxtLink
        :to="props.href"
        :external="props.external"
        :class="
            anchorVariants({
                intent: props.intent,
                size: props.size,
                class: cn(
                    props.iconPosition === 'end' ? 'flex-row-reverse' : '',
                    props.class,
                ),
            })
        "
        @mouseenter="(e: MouseEvent) => animateIcon(e)"
        @focusin="(e: FocusEvent) => animateIcon(e)"
    >
        <Icon
            v-if="props.icon"
            ref="icon"
            :name="props.icon"
            :size="props.iconSize"
            :class="props.iconClass"
        />
        <slot />
    </NuxtLink>
</template>
