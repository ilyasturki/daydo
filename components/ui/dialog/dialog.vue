<script setup lang="ts">
import type { ButtonProps } from '@/components/ui/button/button.vue'

import { Transition, type HTMLAttributes } from 'vue'
import { dialogVariants, type DialogVariantProps } from './dialog-variants'
import { VisuallyHidden } from 'reka-ui'

export type DialogProps = {
    title: string
    description?: string
    showTitle?: boolean
    showDescription?: boolean

    triggerLabel?: string
    triggerProps?: ButtonProps & HTMLAttributes
    closeButton?: boolean
    closeAutoFocus?: boolean

    position?: DialogVariantProps['position']
    class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<DialogProps>(), {
    showTitle: true,
    showDescription: true,
    closeButton: true,
    closeAutoFocus: undefined,
})
defineSlots<{
    default: void
    label: void
}>()

function onCloseAutoFocus(event: Event) {
    if (props.closeAutoFocus === false) {
        event.preventDefault()
    }
}

const titleWrapperComponent = computed(() => {
    if (props.showTitle) {
        return Transition
    }
    return VisuallyHidden
})
const descriptionWrapperComponent = computed(() => {
    if (props.showDescription) {
        return Transition
    }
    return VisuallyHidden
})

// only include `aria-describedby` in the object when the condition is met
const contentPropsBinded = computed(() =>
    props.description ? { 'aria-describedby': undefined } : {},
)
</script>

<template>
    <DialogRoot>
        <DialogTrigger as-child>
            <UiButton v-bind="props.triggerProps">
                {{ triggerLabel }}
            </UiButton>
        </DialogTrigger>
        <DialogPortal>
            <DialogOverlay
                class="fixed inset-0 z-30 bg-primary-950/60 motion-duration-200 data-[state=closed]:motion-opacity-out-0 data-[state=open]:motion-opacity-in-0 dark:bg-primary-950/80"
            />
            <DialogContent
                v-bind="contentPropsBinded"
                :class="
                    cn(
                        dialogVariants({
                            position: props.position,
                        }),
                        props.class,
                    )
                "
                @close-auto-focus="onCloseAutoFocus"
            >
                <component
                    :is="titleWrapperComponent"
                    v-if="props.title"
                    as-child
                >
                    <UiText
                        as-child
                        intent="title"
                        size="lg"
                    >
                        <DialogTitle>
                            {{ props.title }}
                        </DialogTitle>
                    </UiText>
                </component>

                <component
                    :is="descriptionWrapperComponent"
                    v-if="props.description"
                    as-child
                >
                    <UiText
                        as-child
                        intent="muted"
                        size="sm"
                    >
                        <DialogDescription>
                            {{ props.description }}
                        </DialogDescription>
                    </UiText>
                </component>

                <slot />

                <UiDialogClose
                    v-if="closeButton"
                    aria-label="Close"
                    icon="close"
                    intent="ghost"
                    size="md"
                    :is-squared="true"
                    class="absolute top-2 right-2"
                />
            </DialogContent>
        </DialogPortal>
    </DialogRoot>
</template>
