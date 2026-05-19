<script setup lang="ts">
import type { ClassValue } from 'tailwind-variants/lite'
import type { HTMLAttributes } from 'vue'

import DialogClose from './dialog-close.vue'

export interface DialogFooterProps {
    cancelText?: string
    confirmText?: string
    hiddenConfirm?: boolean

    class?: ClassValue
}

const props = withDefaults(defineProps<DialogFooterProps>(), {
    cancelText: 'Cancel',
    confirmText: 'Confirm',
})

const emit = defineEmits<{
    confirm: [event: MouseEvent]
}>()
</script>

<template>
    <footer
        :class="
            cn(
                'flex flex-col-reverse gap-2 sm:flex-row sm:justify-end',
                props.class,
            )
        "
    >
        <DialogClose
            intent="secondary"
            size="sm"
        >
            {{ props.cancelText }}
        </DialogClose>

        <DialogClose
            v-if="!props.hiddenConfirm"
            size="sm"
            @click="(e: MouseEvent) => emit('confirm', e)"
        >
            {{ props.confirmText }}
        </DialogClose>
    </footer>
</template>
