export type ButtonVariantProps = VariantProps<typeof buttonVariants>

export const buttonVariants = tv({
    base: [
        'inline-flex items-center justify-center',
        'whitespace-nowrap select-none',
        'disabled:pointer-events-none',

        'transition-colors',
        'rounded-sm font-semibold',
        'w-full',
    ],
    defaultVariants: {
        intent: 'outline',
        size: 'md',
        isSquared: false,
    },
    variants: {
        intent: {
            unset: null,

            outline: [
                'border-2 shadow-brutal',

                // LIGHT
                'border-gray-800 bg-gray-50 text-gray-950 shadow-gray-800 hover:bg-gray-200',

                // DARK
                'dark:border-gray-400 dark:bg-gray-600 dark:text-gray-200 dark:shadow-gray-300 dark:hover:border-gray-500 dark:hover:bg-gray-700',

                // FOCUS VISIBLE
                'group-focus-visible:-translate-[3px] group-focus-visible:border-2 group-focus-visible:shadow-brutal-lg group-focus-visible:outline-none',
                'group-focus-visible:border-accent-700 group-focus-visible:text-accent-800',
                'dark:group-focus-visible:border-gray-300 dark:group-focus-visible:text-gray-50 dark:group-focus-visible:shadow-gray-400',
                // ACTIVE
                'active:translate-[3px] active:shadow-none',
            ],

            link: [
                'px-0 group-focus-visible:px-2 group-focus-visible:outline-1 hover:underline',

                'text-gray-900 group-focus-visible:outline-gray-500',

                'dark:text-gray-200 dark:group-focus-visible:text-gray-50 dark:hover:text-white',
            ],

            lighted: [
                'text-gray-400 hover:text-gray-950',
                'dark:text-gray-500 dark:hover:text-gray-50',

                'group-focus-visible:underline group-focus-visible:outline-none',
                'group-focus-visible:text-gray-950',
                'dark:group-focus-visible:text-gray-50',
            ],
        },
        size: {
            xs: 'h-fixed-6 gap-0.5 px-1.5 text-xs',
            sm: 'h-fixed-8 gap-1 px-1.5 text-sm',
            md: 'h-fixed-10 gap-1 px-2 text-base',
            lg: 'h-fixed-12 gap-1 px-3 text-lg',
        },
        isSquared: {
            true: 'aspect-square p-0',
            false: undefined,
        },
        // disabledContrast: {
        //     true: [
        //         'disabled:border-gray-400 disabled:bg-gray-200 disabled:text-gray-400 disabled:shadow-gray-400',

        //         'dark:disabled:border-gray-600 dark:disabled:bg-gray-900 dark:disabled:text-gray-500 dark:disabled:shadow-gray-600',
        //     ],
        //     false: null,
        // },
    },
})
