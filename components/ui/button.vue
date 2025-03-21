<script lang="ts" setup>
import { NuxtLink } from '#components'
import type { HTMLAttributes } from 'vue'

type ButtonProps = {
    label?: string
    link?: string | { name: string; query: Record<string, string> }
    type?: 'button' | 'submit' | 'reset'
    icon?: string
    iconSize?: string
    iconPosition?: 'start' | 'end'

    appearance?: ButtonVariantProps['appearance']
    intent?: ButtonVariantProps['intent']
    size?: ButtonVariantProps['size']

    class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<ButtonProps>(), {
    type: 'button',
    iconPosition: 'start',
})

const isSquared = computed(() => {
    return props.icon && !props.label ? true : false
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
                    appearance: props.appearance,
                    intent: props.intent,
                    size: props.size,
                    isSquared,
                }),
                props.class,
            )
        "
    >
        <UiIcon
            v-if="props.icon && props.iconPosition === 'start'"
            :name="props.icon"
            :size="props.iconSize"
        />
        {{ props.label }}
        <slot />
        <UiIcon
            v-if="props.icon && props.iconPosition === 'end'"
            :name="props.icon"
            :size="props.iconSize"
        />
    </component>
</template>
