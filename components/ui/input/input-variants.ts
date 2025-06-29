export type InputVariantProps = VariantProps<typeof inputVariants>

export const inputVariants = tv({
    base: [
        'flex',
        'select-none',
        'disabled:cursor-not-allowed',
        'focus-visible:outline-none',

        'transition duration-50',

        'rounded-sm font-medium',
    ],
    defaultVariants: {
        intent: 'solid',
        size: 'md',
        isGrouped: false,
    },
    variants: {
        intent: {
            solid: [
                'border-2 shadow-brutal',

                // LIGHT
                'border-gray-800 bg-gray-50 text-gray-950 shadow-gray-800',

                // DARK
                'dark:border-gray-400 dark:bg-gray-600 dark:text-gray-200 dark:shadow-gray-300',

                // HOVER
                'hover:bg-gray-100 dark:hover:bg-gray-700',
                // FOCUS
                'focus:shadow-brutal-md',

                // INVALID
                'aria-invalid:border-red-700 aria-invalid:shadow-red-900 dark:aria-invalid:border-red-300 dark:aria-invalid:shadow-red-200',
                // READ-ONLY
                'read-only:text-gray-500',
                'dark:read-only:text-gray-500',
                // DISABLED
                'disabled:opacity-70',
                // AUTOFILL
                'autofill:!shadow-brutal autofill:focus:!shadow-none',
            ],
            secondary: [
                'border-2 shadow-brutal',

                // LIGHT
                'border-secondary-800 bg-secondary-50 text-secondary-900 shadow-secondary-800',

                // DARK
                'dark:border-secondary-300 dark:bg-secondary-600 dark:text-secondary-100 dark:shadow-secondary-100',

                // HOVER
                'hover:bg-secondary-100 dark:hover:bg-secondary-700',
                // FOCUS
                'focus:shadow-brutal-md',

                // INVALID
                'aria-invalid:border-red-700 aria-invalid:shadow-red-900 dark:aria-invalid:border-red-300 dark:aria-invalid:shadow-red-200',
                // READ-ONLY
                'read-only:text-secondary-500',
                'dark:read-only:text-secondary-500',
                // DISABLED
                'disabled:opacity-70',
                // AUTOFILL
                'autofill:!shadow-brutal autofill:focus:!shadow-none',
            ],
            primary: [
                'border-2 shadow-brutal',

                // LIGHT
                'border-primary-800 bg-primary-50 text-primary-900 shadow-primary-800',

                // DARK
                'dark:border-primary-300 dark:bg-primary-600 dark:text-primary-100 dark:shadow-primary-100',

                // HOVER
                'hover:bg-primary-100 dark:hover:bg-primary-700',
                // FOCUS
                'focus:shadow-brutal-md',

                // INVALID
                'aria-invalid:border-red-700 aria-invalid:shadow-red-900 dark:aria-invalid:border-red-300 dark:aria-invalid:shadow-red-200',
                // READ-ONLY
                'read-only:text-primary-500',
                'dark:read-only:text-primary-500',
                // DISABLED
                'disabled:opacity-70',
                // AUTOFILL
                'autofill:!shadow-brutal autofill:focus:!shadow-none',
            ],
            completed: [
                'border-2 shadow-brutal',

                // LIGHT
                'border-completed-800 bg-completed-50 text-completed-900 shadow-completed-800',

                // DARK
                'dark:border-completed-300 dark:bg-completed-600 dark:text-completed-100 dark:shadow-completed-100',

                // HOVER
                'hover:bg-completed-100 dark:hover:bg-completed-700',
                // FOCUS
                'focus:shadow-brutal-md',

                // INVALID
                'aria-invalid:border-red-700 aria-invalid:shadow-red-900 dark:aria-invalid:border-red-300 dark:aria-invalid:shadow-red-200',
                // READ-ONLY
                'read-only:text-completed-500',
                'dark:read-only:text-completed-500',
                // DISABLED
                'disabled:opacity-70',
                // AUTOFILL
                'autofill:!shadow-brutal autofill:focus:!shadow-none',
            ],
            pending: [
                'border-2 shadow-brutal',

                // LIGHT
                'border-pending-800 bg-pending-50 text-pending-900 shadow-pending-800',

                // DARK
                'dark:border-pending-300 dark:bg-pending-600 dark:text-pending-100 dark:shadow-pending-100',

                // HOVER
                'hover:bg-pending-100 dark:hover:bg-pending-700',
                // FOCUS
                'focus:shadow-brutal-md',

                // INVALID
                'aria-invalid:border-red-700 aria-invalid:shadow-red-900 dark:aria-invalid:border-red-300 dark:aria-invalid:shadow-red-200',
                // READ-ONLY
                'read-only:text-pending-500',
                'dark:read-only:text-pending-500',
                // DISABLED
                'disabled:opacity-70',
                // AUTOFILL
                'autofill:!shadow-brutal autofill:focus:!shadow-none',
            ],
        },
        size: {
            xs: 'h-6 px-1.5 text-sm',
            sm: 'h-8 px-2',
            md: 'h-10 px-2',
            lg: 'h-12 px-2.5 text-lg',
        },
        isGrouped: {
            true: [
                'relative',
                'not-first:rounded-s-none not-first:border-s-1 not-last:rounded-e-none not-last:border-e-1',
                'group-not-first:rounded-t-none group-not-first:border-t-1 group-not-last:rounded-b-none group-not-last:border-b-1',
            ],
            pinInput: [
                'relative',
                'not-first:rounded-s-none not-first:border-s-1 not-nth-last-2:rounded-e-none not-nth-last-2:border-e-1',
                'group-not-first:rounded-t-none group-not-first:border-t-1 group-not-last:rounded-b-none group-not-last:border-b-1',
            ],
            false: undefined,
        },
    },
})
