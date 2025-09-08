import type { VariantProps } from 'tailwind-variants'

import { tv } from '~/utils/tailwind'

export type ToastVariants = VariantProps<typeof toastVariants>
export const toastVariants = tv({
    slots: {
        root: [
            'flex items-center justify-between gap-x-4',
            'rounded-sm border-2 px-2 py-3 shadow-brutal',
            'min-w-sm',

            'fixed',
            // bottom right corner
            'right-5 bottom-5',

            // Tailwind motion transitions based on data-state
            'motion-duration-200',
            // OPEN STATE
            'data-[state=open]:motion-opacity-in-0 not-data-[swipe=cancel]:not-data-[swipe=move]:data-[state=open]:motion-translate-x-in-100',
            'data-[state=open]:motion-blur-in-sm',
            'data-[state=open]:motion-ease-spring-bouncier',
            // CLOSED STATE
            'data-[state=closed]:motion-opacity-out-0 not-data-[swipe=end]:data-[state=closed]:motion-translate-x-out-100',
            'not-data-[swipe=end]:data-[state=closed]:motion-blur-out-sm',
            'data-[state=closed]:motion-ease-out',

            // SWIPE STATE
            'data-[swipe=move]:translate-x-[var(--reka-toast-swipe-move-x)]',
            'data-[swipe=cancel]:translate-x-0 data-[swipe=cancel]:transition-transform',
            'data-[swipe=end]:animate-toast-swipe-right',
        ],
        title: 'text-md flex items-center gap-2 font-semibold',
        icon: 'mb-0.5 inline-flex size-5',
        description: 'text-sm font-semibold opacity-60',
        closeButton: 'absolute top-1.5 right-1.5',
    },
    defaultVariants: {
        intent: 'info',
    },
    variants: {
        intent: {
            info: {
                root: [
                    'border-gray-200 bg-white text-gray-950 shadow-gray-200',
                    'dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200 dark:shadow-gray-600',
                ],
            },
            destructive: {
                root: [
                    'border-red-800 bg-red-50 text-red-950 shadow-red-800',
                    'dark:border-red-300 dark:bg-red-700 dark:text-red-200 dark:shadow-red-200',
                ],
            },
        },
    },
})
