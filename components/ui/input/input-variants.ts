import { tv, type VariantProps } from 'tailwind-variants'

export type InputVariantProps = VariantProps<typeof inputVariants>

export const inputVariants = tv({
    base: [
        'flex w-full',
        'select-none focus-visible:outline-none disabled:cursor-not-allowed',

        'transition-colors',
        'rounded-sm font-semibold',
    ],
    defaultVariants: {
        intent: 'primary',
        size: 'md',
        isGrouped: false,
    },
    variants: {
        intent: {
            primary: [
                'border-2',
                'shadow-brutal focus:shadow-brutal-md',

                // LIGHT MODE
                'border-gray-800 bg-gray-100 text-gray-800 shadow-gray-800 hover:bg-gray-50 focus:shadow-accent-950 focus:not-read-only:border-accent-700',

                // DARK MODE
                'dark:border-gray-400 dark:bg-gray-600 dark:text-gray-100 dark:shadow-gray-300 dark:hover:bg-gray-700 dark:focus:shadow-gray-400 dark:focus:not-read-only:border-gray-200',

                // INVALID
                'aria-invalid:border-red-700 aria-invalid:shadow-red-900 aria-invalid:focus:border-red-600 dark:aria-invalid:border-red-300 dark:aria-invalid:shadow-red-200 dark:aria-invalid:focus:border-red-200 dark:aria-invalid:focus:shadow-red-100',
                // READ-ONLY
                'read-only:text-gray-500',
                'dark:read-only:text-gray-500',
                // DISABLED
                'disabled:opacity-70',
                // AUTOFILL
                'autofill:!shadow-brutal autofill:focus:!shadow-brutal-md',
            ],
        },
        size: {
            sm: 'h-8 px-2',
            md: 'h-10 px-2',
            lg: 'h-12 px-2.5',
        },
        isGrouped: {
            true: 'not-first:border-l-0 first:rounded-l nth-last-2:rounded-r',
        },
    },
})
