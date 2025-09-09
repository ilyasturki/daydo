<script lang="ts" setup>
import type { HTMLAttributes } from 'vue'

import type { NavLinkVariantProps } from './nav-link-variants'
import { NuxtLink } from '#components'
import Icon from '~/components/ui/icon.vue'
import { navLinkVariants } from './nav-link-variants'

export interface LinkProps {
    href: Link
    external?: boolean

    loading?: boolean

    icon?: string
    iconSize?: string
    iconPosition?: 'start' | 'end'
    iconClass?: HTMLAttributes['class']

    intent?: NavLinkVariantProps['intent']
    size?: NavLinkVariantProps['size']

    class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<LinkProps>(), {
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
        :disabled="props.loading"
        :external="props.external"
        :class="
            navLinkVariants({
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
    </NuxtLink>
</template>
