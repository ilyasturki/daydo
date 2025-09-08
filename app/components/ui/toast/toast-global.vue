<script setup lang="ts">
import { Toast as RekaToast } from 'reka-ui/namespaced'

import Toast from '~/components/ui/toast/toast.vue'
import { useToast } from './use-toast'

const { toasts, removeToast } = useToast()
</script>

<template>
    <RekaToast.Provider :duration="3000">
        <RekaToast.Viewport
            class="fixed right-0 bottom-0 z-tooltip flex w-full max-w-sm flex-col gap-4 p-6 sm:right-6 sm:bottom-6 sm:w-auto"
        />

        <Toast
            v-for="toast in toasts"
            :key="toast.id"
            :title="toast.title"
            :description="toast.description"
            :icon="toast.icon"
            :intent="toast.intent"
            :class="toast.class"
            @dismiss="() => removeToast(toast.id)"
        />
    </RekaToast.Provider>
</template>
