export type ButtonVariantProps = VariantProps<typeof buttonVariants>

export const buttonVariants = tv({
    base: [
        'inline-flex items-center justify-center',
        'whitespace-nowrap select-none',
        'disabled:pointer-events-none',

        'transition duration-50',

        'rounded-sm font-semibold',
    ],
    defaultVariants: {
        intent: 'outline',
        size: 'md',
        isSquared: false,
        isGrouped: false,
    },
    variants: {
        intent: {
            unset: null,

            outline: [
                'border-2 shadow-brutal',

                // LIGHT
                'border-gray-800 bg-gray-50 text-gray-950 shadow-gray-800',

                // DARK
                'dark:border-gray-400 dark:bg-gray-600 dark:text-gray-200 dark:shadow-gray-300',

                // HOVER
                'hover:translate-[3px] hover:shadow-none',
                // ACTIVE
                'active:bg-gray-100 active:shadow-sm active:dark:bg-gray-700',
                // FOCUS VISIBLE
                'focus-visible:translate-[3px] focus-visible:shadow-none focus-visible:outline-none',
                'focus-visible:ring-2 focus-visible:ring-offset-3',
            ],

            link: [
                'px-0 hover:underline focus-visible:px-2 focus-visible:outline-1',

                'text-gray-900 focus-visible:outline-gray-500',

                'dark:text-gray-200 dark:hover:text-white dark:focus-visible:text-gray-50',
            ],

            lighted: [
                'text-gray-400 hover:text-gray-950',
                'dark:text-gray-500 dark:hover:text-gray-50',

                'focus-visible:underline focus-visible:outline-none',
                'focus-visible:text-gray-950',
                'dark:focus-visible:text-gray-50',
            ],
        },
        size: {
            xs: 'h-fixed-6 gap-0.5 px-1.5 text-xs',
            sm: 'h-fixed-8 gap-1 px-1.5 text-sm',
            md: 'h-fixed-10 gap-1 px-2 text-base',
            lg: 'h-fixed-12 gap-1 px-3 text-lg',
        },
        isGrouped: {
            true: [
                'relative',
                'not-first:rounded-s-none not-first:border-s-1 not-last:rounded-e-none not-last:border-e-1',
                'group-not-first:rounded-t-none group-not-first:border-t-1 group-not-last:rounded-b-none group-not-last:border-b-1',
            ],
            false: undefined,
        },
        isSquared: {
            true: 'aspect-square p-0',
            false: undefined,
        },
    },
})
