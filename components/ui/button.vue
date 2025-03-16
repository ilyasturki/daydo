<script lang="ts" setup>
import { NuxtLink } from '#components'
import type { HTMLAttributes } from 'vue'

interface Props {
    label?: string
    link?: string | { name: string; query: Record<string, string> }
    type?: 'button' | 'submit' | 'reset'
    icon?: string
    iconPosition?: 'start' | 'end'

    form?: ButtonVariantProps['form']
    size?: ButtonVariantProps['size']
    variant?: ButtonVariantProps['variant']
    class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<Props>(), {
    type: 'button',
    iconPosition: 'start',
})

const computedSize = computed(() => {
    if (props.icon && !props.label && !props.size) {
        return 'icon'
    }

    return props.size
})

const component = computed(() => {
    return props.link ? NuxtLink : 'button'
})

const type = computed(() => (props.link ? undefined : props.type))
</script>

<template>
    <component
        :is="component"
        :type="type"
        :to="props.link"
        :class="
            cn(
                buttonVariants({
                    variant: props.variant,
                    size: computedSize,
                    form: props.form,
                }),
                props.class,
                'flex gap-1',
            )
        "
    >
        <Icon
            v-if="props.icon && props.iconPosition === 'start'"
            :name="props.icon"
            class="text-gray-800"
        />
        {{ props.label }}
        <slot />
        <Icon
            v-if="props.icon && props.iconPosition === 'end'"
            :name="props.icon"
        />
    </component>
</template>
