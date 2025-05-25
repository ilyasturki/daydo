export type InputVariantProps = VariantProps<typeof inputVariants>

export const inputVariants = tv({
    base: [
        'flex',
        'select-none',
        'disabled:cursor-not-allowed',
        'focus-visible:outline-none',

        'transition duration-50',

        'rounded-sm font-semibold',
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
