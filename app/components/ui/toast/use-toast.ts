import type { ClassValue } from 'tailwind-variants/lite'

import type { ToastVariants } from '~/components/ui/toast/toast-variants'
import { logger } from '~~/shared/utils/logger'

export interface Toast {
    id: string
    title: string
    description?: string
    icon?: string

    intent?: ToastVariants['intent']
    class?: ClassValue
}
export type ToastOptions = Omit<Toast, 'id'>

export function useToast() {
    const toasts = useState<Toast[]>('toasts', () => [])

    function addToast(toast: ToastOptions) {
        const id = crypto.randomUUID()
        const newToast: Toast = {
            ...toast,
            id,
        }
        toasts.value.push(newToast)
        return id
    }

    function removeToast(id: string) {
        const index = toasts.value.findIndex((toast) => toast.id === id)
        if (index === -1) {
            logger.warn(`Toast with id ${id} not found for removal.`)
            return
        }
        toasts.value.splice(index, 1)
    }

    function toastInfo(toast: ToastOptions) {
        return addToast({ ...toast, intent: 'info' })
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
