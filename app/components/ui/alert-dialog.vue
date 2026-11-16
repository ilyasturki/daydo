<script setup lang="ts">
import { AlertDialog } from 'reka-ui/namespaced'

import Button from '~/components/ui/button/button.vue'
import { dialogVariants } from '~/components/ui/dialog/dialog-variants'

export interface AlertDialogProps {
    title?: string
    description?: string
    confirmText?: string
    cancelText?: string
    removeTrigger?: boolean
}

export interface AlertDialogEmits {
    confirm: []
    cancel: []
}

const isOpen = defineModel<boolean>('open')

const props = withDefaults(defineProps<AlertDialogProps>(), {
    title: 'Are you sure?',
    description: 'This action cannot be undone.',
    confirmText: 'Continue',
    cancelText: 'Cancel',
})

defineEmits<AlertDialogEmits>()

defineSlots<{ default: () => void; trigger: () => void }>()

const { overlay, content, innerContent } = dialogVariants({ type: 'alert' })
</script>

<template>
    <AlertDialog.Root
        v-slot="{ close }"
        v-model:open="isOpen"
    >
        <AlertDialog.Trigger
            v-if="!props.removeTrigger"
            :as-child="true"
        >
            <slot name="trigger" />
        </AlertDialog.Trigger>
        <AlertDialog.Portal>
            <AlertDialog.Overlay :class="overlay()" />
            <AlertDialog.Content
                :class="content({ class: innerContent() })"
                @interact-outside="close"
            >
                <header class="space-y-2 text-center sm:text-left">
                    <AlertDialog.Title class="text-lg font-semibold">
                        {{ props.title }}
                    </AlertDialog.Title>
                    <AlertDialog.Description
                        class="text-sm font-semibold text-foreground/70"
                    >
                        {{ props.description }}
                    </AlertDialog.Description>
                </header>

                <footer
                    class="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end"
                >
                    <AlertDialog.Cancel
                        :as-child="true"
                        @click="$emit('cancel')"
                    >
                        <Button
                            icon="cancel"
                            size="sm"
                        >
                            {{ props.cancelText }}
                        </Button>
                    </AlertDialog.Cancel>
                    <AlertDialog.Action
                        :as-child="true"
                        @click="$emit('confirm')"
                    >
                        <Button
                            icon="trash"
                            intent="destructive"
                            size="sm"
                        >
                            {{ props.confirmText }}
                        </Button>
                    </AlertDialog.Action>
                </footer>
            </AlertDialog.Content>
        </AlertDialog.Portal>
    </AlertDialog.Root>
</template>
