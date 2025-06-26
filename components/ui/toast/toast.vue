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

            <ToastClose as-child>
                <UiButton
                    intent="lighted"
                    size="sm"
                    icon="close"
                    :is-squared="true"
                    outer-class="absolute top-1.5 right-1.5"
                />
            </ToastClose>
        </ToastRoot>
    </ToastProvider>
</template>
