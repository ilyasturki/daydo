import type { ToastVariants } from '@/components/ui/toast/toast-variants'

export type Toast = {
    id: string
    title?: string
    description?: string
    icon?: string
    duration?: number

    intent?: ToastVariants['intent']
    class?: HTMLAttributes['class']
}
export type ToastOptions = Omit<Toast, 'id'>

const toasts = ref<Toast[]>([])

function generateId() {
    return Math.random().toString(36).substring(2, 9)
}

export const useToast = () => {
    function addToast(toast: ToastOptions) {
        const id = generateId()
        const newToast: Toast = {
            ...toast,
            id,
        }
        toasts.value.push(newToast)
        return id
    }

    function removeToast(id: string) {
        const index = toasts.value.findIndex((toast) => toast.id === id)
        if (index > -1) {
            toasts.value.splice(index, 1)
        }
    }

    function toastInfo(toast: ToastOptions) {
        return addToast(toast)
    }
    function toastError(toast: ToastOptions) {
        return addToast({
            ...toast,
            intent: 'destructive',
        })
    }

    return {
        toasts: readonly(toasts),
        toastInfo,
        toastError,
        removeToast,
    }
}
