import type { ToastVariants } from '@/components/ui/toast/toast-variants'

export type Toast = {
    id: string
    title?: string
    description?: string
    intent?: ToastVariants['intent']
    duration?: number
    open: boolean
    class?: string
}

const toasts = ref<Toast[]>([])

export const useToast = () => {
    function generateId() {
        return Math.random().toString(36).substring(2, 9)
    }

    function addToast(toast: Omit<Toast, 'id' | 'open'>) {
        const id = generateId()
        const newToast: Toast = {
            id,
            open: true,
            duration: 5000,
            ...toast,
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

    function toast(options: Omit<Toast, 'id' | 'open'>) {
        return addToast(options)
    }

    toast.info = (title: string, description?: string) => {
        return addToast({
            title,
            description,
        })
    }
    toast.error = (title: string, description?: string) => {
        return addToast({
            title,
            description,
            intent: 'destructive',
        })
    }

    return {
        toasts: readonly(toasts),
        toast,
        removeToast,
    }
}
