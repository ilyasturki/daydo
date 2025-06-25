<script setup lang="ts">
import { alertDialogVariants } from './alert-dialog-variants'

interface AlertDialogProps {
    open?: boolean
    title?: string
    description?: string
    confirmText?: string
    cancelText?: string
    variant?: 'default' | 'destructive'
}

interface AlertDialogEmits {
    confirm: []
    cancel: []
    'update:open': [value: boolean]
}

withDefaults(defineProps<AlertDialogProps>(), {
    open: false,
    title: 'Are you sure?',
    description: 'This action cannot be undone.',
    confirmText: 'Continue',
    cancelText: 'Cancel',
    variant: 'default',
})

defineEmits<AlertDialogEmits>()

const {
    overlay,
    content,
    header,
    footer,
    title: titleVariant,
    description: descriptionVariant,
} = alertDialogVariants()
</script>

<template>
    <AlertDialogRoot
        :open="open"
        @update:open="$emit('update:open', $event)"
    >
        <AlertDialogTrigger as-child>
            <slot name="trigger" />
        </AlertDialogTrigger>
        <AlertDialogPortal>
            <AlertDialogOverlay :class="overlay()" />
            <AlertDialogContent :class="content()">
                <div :class="header()">
                    <AlertDialogTitle :class="titleVariant()">
                        {{ title }}
                    </AlertDialogTitle>
                    <AlertDialogDescription :class="descriptionVariant()">
                        {{ description }}
                    </AlertDialogDescription>
                </div>
                <div :class="footer()">
                    <AlertDialogCancel
                        as-child
                        @click="$emit('cancel')"
                    >
                        <UiButton variant="outline">
                            {{ cancelText }}
                        </UiButton>
                    </AlertDialogCancel>
                    <AlertDialogAction
                        as-child
                        @click="$emit('confirm')"
                    >
                        <UiButton
                            :variant="
                                variant === 'destructive' ? 'destructive' : (
                                    'default'
                                )
                            "
                        >
                            {{ confirmText }}
                        </UiButton>
                    </AlertDialogAction>
                </div>
            </AlertDialogContent>
        </AlertDialogPortal>
    </AlertDialogRoot>
</template>
