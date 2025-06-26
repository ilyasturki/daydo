<script setup lang="ts">
import { alertDialogVariants } from './alert-dialog-variants'

export type AlertDialogProps = {
    open?: boolean
    title?: string
    description?: string
    confirmText?: string
    cancelText?: string
    variant?: 'default' | 'destructive'
}

export type AlertDialogEmits = {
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

const { overlay, content, header, footer } = alertDialogVariants()
</script>

<template>
    <AlertDialogRoot
        v-model:open="isOpen"
        v-slot="{ close }"
    >
        <AlertDialogTrigger as-child>
            <slot name="trigger" />
        </AlertDialogTrigger>
        <AlertDialogPortal>
            <AlertDialogOverlay :class="overlay()" />
            <AlertDialogContent
                :class="content()"
                @interact-outside="close"
            >
                <div :class="header()">
                    <UiText
                        as-child
                        intent="title"
                        size="lg"
                    >
                        <AlertDialogTitle>
                            {{ props.title }}
                        </AlertDialogTitle>
                    </UiText>
                    <UiText
                        as-child
                        intent="muted"
                        size="sm"
                    >
                        <AlertDialogDescription>
                            {{ props.description }}
                        </AlertDialogDescription>
                    </UiText>
                </div>

                <div :class="footer()">
                    <AlertDialogCancel
                        as-child
                        @click="$emit('cancel')"
                    >
                        <UiButton intent="outline">
                            {{ props.cancelText }}
                        </UiButton>
                    </AlertDialogCancel>
                    <AlertDialogAction
                        as-child
                        @click="$emit('confirm')"
                    >
                        <UiButton intent="destructive">
                            {{ props.confirmText }}
                        </UiButton>
                    </AlertDialogAction>
                </div>
            </AlertDialogContent>
        </AlertDialogPortal>
    </AlertDialogRoot>
</template>
