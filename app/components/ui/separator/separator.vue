<script lang="ts" setup>
import type { SeparatorProps as RekaSeparatorProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import type { ClassValue } from 'tailwind-variants/lite'
import { Separator } from 'reka-ui'

import type { SeparatorVariantProps } from './separator-variants'
import { separatorVariants } from './separator-variants'

export interface SeparatorProps {
    decorative?: RekaSeparatorProps['decorative']
    orientation?: RekaSeparatorProps['orientation']

    color?: SeparatorVariantProps['color']
    size?: SeparatorVariantProps['size']
    class?: ClassValue
}

const props = withDefaults(defineProps<SeparatorProps>(), {
    orientation: 'horizontal',
    decorative: false,
})
</script>

<template>
    <Separator
        :decorative="props.decorative"
        :orientation="props.orientation"
        :class="
            separatorVariants({
                size: props.size,
                color: props.color,
                class: props.class,
            })
        "
    />
</template>
