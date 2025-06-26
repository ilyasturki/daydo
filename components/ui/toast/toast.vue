<script setup lang="ts">
import { toastVariants } from './toast-variants'

const { toasts, removeToast } = useToast()
</script>

<template>
    <ToastProvider>
        <ToastViewport
            class="fixed right-0 bottom-0 z-50 flex w-full max-w-sm flex-col gap-4 p-6 sm:right-6 sm:bottom-6 sm:w-auto"
        />

        <ToastRoot
            v-for="toast in toasts"
            :key="toast.id"
            :duration="toast.duration"
            :class="toastVariants({ intent: toast.intent, class: toast.class })"
            @update:open="
                (open) => {
                    if (!open) {
                        removeToast(toast.id)
                    }
                }
            "
        >
            <div class="flex flex-col gap-1">
                <ToastTitle
                    class="text-md flex items-center gap-2 font-semibold"
                >
                    <UiIcon
                        v-if="toast.icon"
                        :name="toast.icon"
                        class="inline-block size-5"
                    />
                    {{ toast.title }}
                </ToastTitle>
                <ToastDescription
                    v-if="toast.description"
                    class="text-sm font-semibold opacity-60"
                >
                    {{ toast.description }}
                </ToastDescription>
            </div>
            <!-- <ToastClose
                class="text-foreground/50 hover:text-foreground absolute top-2 right-2 rounded-md p-1 opacity-0 transition-opacity group-hover:opacity-100 group-[.destructive]:text-red-300 group-[.destructive]:hover:text-red-50 focus:opacity-100 focus:ring-2 focus:outline-none group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600"
            /> -->
        </ToastRoot>
    </ToastProvider>
</template>
