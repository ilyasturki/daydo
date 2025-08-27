<script setup lang="ts">
import type { ButtonProps } from '~/components/ui/button/button.vue'
import type { HTMLAttributes } from 'vue'
import { VisuallyHidden } from 'reka-ui'
import { Transition } from 'vue'

import type { DialogVariantProps } from './dialog-variants'
import { dialogVariants } from './dialog-variants'

export type DialogProps = {
    title?: string
    description?: string
    showTitle?: boolean
    showDescription?: boolean

    triggerLabel?: string
    trigger?: ButtonProps & HTMLAttributes
    disableTrigger?: boolean
    closeButton?: boolean
    closeAutoFocus?: boolean

    position?: DialogVariantProps['position']
    class?: HTMLAttributes['class']
}

const isOpen = defineModel<boolean>('open')
const props = withDefaults(defineProps<DialogProps>(), {
    showTitle: true,
    showDescription: true,
    disableTrigger: false,
    closeButton: true,
    closeAutoFocus: undefined,
})
const emit = defineEmits<{
    close: []
}>()
whenever(
    () => isOpen.value === false,
    () => emit('close'),
)
defineSlots<{
    default: void
    label: void
    title: void
    description: void
}>()
const slots = useSlots()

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
    <DialogRoot v-model:open="isOpen">
        <DialogTrigger
            v-if="disableTrigger !== true"
            as-child
        >
            <UiButton v-bind="props.trigger">
                {{ triggerLabel }}
            </UiButton>
        </DialogTrigger>
        <DialogPortal>
            <DialogOverlay
                class="motion-duration-200 data-[state=closed]:motion-opacity-out-0 data-[state=open]:motion-opacity-in-0 fixed inset-0 z-30 bg-gray-950/60 dark:bg-gray-950/80"
            />
            <DialogContent
                v-bind="contentPropsBinded"
                :class="
                    dialogVariants({
                        position: props.position,
                        class: props.class,
                    })
                "
                @close-auto-focus="onCloseAutoFocus"
            >
                <div class="flex w-full max-w-2xl flex-col gap-5 p-5">
                    <component
                        :is="titleWrapperComponent"
                        v-if="slots.title || props.title"
                        as-child
                    >
                        <UiText
                            as-child
                            intent="title"
                            size="lg"
                        >
                            <DialogTitle>
                                <slot name="title">
                                    {{ props.title }}
                                </slot>
                            </DialogTitle>
                        </UiText>
                    </component>

                    <component
                        :is="descriptionWrapperComponent"
                        v-if="slots.description || props.description"
                        as-child
                    >
                        <UiText
                            as-child
                            intent="muted"
                            size="sm"
                        >
                            <DialogDescription>
                                <slot name="description">
                                    {{ props.description }}
                                </slot>
                            </DialogDescription>
                        </UiText>
                    </component>

                    <slot />

                    <UiDialogClose
                        v-if="props.closeButton"
                        aria-label="Close"
                        icon="close"
                        size="sm"
                        :is-squared="true"
                        outer-class="absolute right-2 top-2"
                    />
                </div>
            </DialogContent>
        </DialogPortal>
    </DialogRoot>
</template>
