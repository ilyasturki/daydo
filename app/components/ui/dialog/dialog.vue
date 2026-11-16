<script setup lang="ts">
import type { ClassValue } from 'tailwind-variants/lite'
import type { HTMLAttributes } from 'vue'
import { Dialog } from 'reka-ui/namespaced'
import { whenever } from '@vueuse/core'

import type { ButtonProps } from '~/components/ui/button/button.vue'
import type { DialogVariantProps } from './dialog-variants'
import Button from '~/components/ui/button/button.vue'
import DialogClose from './dialog-close.vue'
import DialogHeader from './dialog-header.vue'
import { dialogVariants } from './dialog-variants'

export interface DialogProps {
    title: string
    description?: string
    isDescriptionHidden?: boolean

    triggerLabel?: string
    trigger?: ButtonProps & HTMLAttributes
    disableTrigger?: boolean
    disableCloseButton?: boolean
    closeAutoFocus?: boolean

    position?: DialogVariantProps['position']
    class?: ClassValue
    innerClass?: ClassValue
}

const isOpen = defineModel<boolean>('open')
const props = defineProps<DialogProps>()
const emit = defineEmits<{
    close: []
    keydown: [event: KeyboardEvent]
}>()
defineSlots<{
    default: (props: { close: () => void }) => void
    trigger: () => void
    title: () => void
    description: () => void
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

const { overlay, content, innerContent } = dialogVariants({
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
                @close-auto-focus="onCloseAutoFocus"
            >
                <div
                    :class="
                        innerContent({
                            class: props.innerClass,
                        })
                    "
                >
                    <DialogHeader
                        :title="props.title"
                        :description="props.description"
                        :is-description-hidden="props.isDescriptionHidden"
                    >
                        <template #title>
                            <slot name="title" />
                        </template>
                        <template #description>
                            <slot name="description" />
                        </template>
                    </DialogHeader>

                    <slot :close="close" />
                </div>

                <DialogClose
                    v-if="!props.disableCloseButton"
                    aria-label="Close"
                    icon="close"
                    intent="ghost"
                    size="xs"
                    :is-squared="true"
                    class="absolute top-2 right-2"
                />
            </Dialog.Content>
        </Dialog.Portal>
    </Dialog.Root>
</template>
