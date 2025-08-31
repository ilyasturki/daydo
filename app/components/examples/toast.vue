<script lang="ts" setup>
import Button from '~/components/ui/button/button.vue'
import { useToast } from '~/components/ui/toast/use-toast'
import ExampleSection from './components/example-section.vue'

const { toastInfo, toastError, removeToast, toasts } = useToast()

function basicToast() {
    toastInfo({
        title: 'Basic Toast',
    })
}

function toastWithDescription() {
    toastInfo({
        title: 'Toast with Description',
        description:
            'This toast includes additional descriptive text below the title.',
    })
}

function toastWithIcon() {
    toastInfo({
        title: 'Success!',
        description: 'Operation completed successfully.',
        icon: 'check',
    })
}

function errorToast() {
    toastError({
        title: 'Error Occurred',
        description: 'Something went wrong. Please try again.',
        icon: 'alert',
    })
}

function customStyledToast() {
    toastInfo({
        title: 'Custom Styled Toast',
        description: 'This toast has custom CSS classes applied.',
        icon: 'menu',
        class: 'border-blue-500 bg-blue-50 text-blue-900',
    })
}

function multipleToasts() {
    toastInfo({ title: 'First Toast', icon: 'ph:number-circle-one' })
    toastInfo({ title: 'Second Toast', icon: 'ph:number-circle-two' })
    toastError({ title: 'Third Toast (Error)', icon: 'ph:number-circle-three' })
}

function longContentToast() {
    toastInfo({
        title: 'Toast with Very Long Content',
        description:
            'This is a toast with an extremely long description that demonstrates how the toast component handles lengthy text content. It should wrap properly and maintain good readability while not breaking the layout of the toast notification system.',
    })
}

function removeAllToasts() {
    for (const toast of toasts.value) removeToast(toast.id)
}

function removeLatestToast() {
    if (toasts.value.length <= 0) {
        return
    }
    const latestToast = toasts.value.at(-1)
    if (!latestToast) {
        return
    }
    removeToast(latestToast.id)
}

const numberOfToasts = computed(() => toasts.value.length)
</script>

<template>
    <ExampleSection name="basic_usage">
        <Button @click="() => basicToast()"> Basic Toast </Button>

        <Button @click="() => toastWithDescription()">
            Toast with Description
        </Button>

        <Button @click="() => toastWithIcon()"> Toast with Icon </Button>
    </ExampleSection>

    <ExampleSection name="composable_methods">
        <Button
            @click="() => toastInfo({ title: 'Info Toast', icon: 'ph:info' })"
        >
            toastInfo()
        </Button>

        <Button @click="() => errorToast()"> toastError() </Button>
    </ExampleSection>

    <ExampleSection name="advanced_features">
        <Button @click="() => customStyledToast()">
            Custom Styled Toast
        </Button>

        <Button @click="() => multipleToasts()"> Multiple Toasts </Button>

        <Button @click="() => longContentToast()"> Long Content Toast </Button>
    </ExampleSection>

    <ExampleSection name="toast_management">
        <Button
            intent="secondary"
            @click="() => removeLatestToast()"
        >
            Remove Latest Toast
        </Button>

        <Button
            intent="destructive"
            @click="() => removeAllToasts()"
        >
            Remove All Toasts
        </Button>

        <div class="text-sm text-gray-500">
            Active toasts: {{ numberOfToasts }}
        </div>
    </ExampleSection>
</template>
