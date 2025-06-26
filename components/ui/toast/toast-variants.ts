export type ToastVariants = VariantProps<typeof toastVariants>
export const toastVariants = tv({
    base: [
        'flex items-center justify-between gap-x-4',
        'rounded-sm border-2 px-2 py-3 shadow-brutal',
        'min-w-sm',

        'fixed',
        // bottom right corner
        'right-5 bottom-5',
    ],
    variants: {
        intent: {
            default: [
                'border-gray-200 bg-white text-gray-950 shadow-gray-200',
                'dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200 dark:shadow-gray-600',
            ],
            destructive: [
                'border-red-800 bg-red-50 text-red-950 shadow-red-800',
                'dark:border-red-300 dark:bg-red-700 dark:text-red-200 dark:shadow-red-200',
            ],
        },
    },
    defaultVariants: {
        intent: 'default',
    },
})
