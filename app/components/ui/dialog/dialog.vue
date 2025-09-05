<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { VisuallyHidden } from 'reka-ui'
import { Dialog } from 'reka-ui/namespaced'

import type { ButtonProps } from '~/components/ui/button/button.vue'
import type { DialogVariantProps } from './dialog-variants'
import Button from '~/components/ui/button/button.vue'
import DialogClose from './dialog-close.vue'
import DialogHeader from './dialog-header.vue'
import { dialogVariants } from './dialog-variants'

export interface DialogProps {
    title: string
    description?: string
    isHeaderHidden?: boolean

    triggerLabel?: string
    trigger?: ButtonProps & HTMLAttributes
    disableTrigger?: boolean
    disableCloseButton?: boolean
    closeAutoFocus?: boolean

    position?: DialogVariantProps['position']
    class?: HTMLAttributes['class']
}

const isOpen = defineModel<boolean>('open')
const props = defineProps<DialogProps>()
const emit = defineEmits<{
    close: []
    keydown: [event: KeyboardEvent]
}>()
defineSlots<{
    default: (props: { close: () => void }) => void
    trigger: void
    label: void
}>()

whenever(
    () => isOpen.value === false,
    () => emit('close'),
)

function onCloseAutoFocus(event: Event) {
    if (props.closeAutoFocus === false) {
        event.preventDefault()
    }
}

// only include `aria-describedby` in the object when the condition is met
const contentPropsBinded = computed(() =>
    props.description ? { 'aria-describedby': undefined } : {},
)

const { overlay, content } = dialogVariants({
    type: 'dialog',
    position: props.position,
})
</script>

<template>
    <Dialog.Root
        v-slot="{ close }"
        v-model:open="isOpen"
    >
        <Dialog.Trigger
            v-if="props.disableTrigger !== true"
            :as-child="true"
        >
            <slot name="trigger">
                <Button v-bind="props.trigger">
                    {{ triggerLabel }}
                </Button>
            </slot>
        </Dialog.Trigger>
        <Dialog.Portal>
            <Dialog.Overlay :class="overlay()" />
            <Dialog.Content
                v-bind="contentPropsBinded"
                :class="
                    content({
                        class: props.class,
                    })
                "
                @keydown="(e: KeyboardEvent) => emit('keydown', e)"
                @close-auto-focus="(e) => onCloseAutoFocus(e)"
            >
                <VisuallyHidden v-if="props.isHeaderHidden">
                    <DialogHeader
                        :title="props.title"
                        :description="props.description"
                    />
                </VisuallyHidden>
                <DialogHeader
                    v-else
                    :title="props.title"
                    :description="props.description"
                />

                <slot :close="close" />

                <DialogClose
                    v-if="!props.disableCloseButton"
                    aria-label="Close"
                    icon="close"
                    intent="ghost"
                    size="xs"
                    :is-squared="true"
                    class="absolute right-2 top-2"
                />
            </Dialog.Content>
        </Dialog.Portal>
    </Dialog.Root>
</template>
