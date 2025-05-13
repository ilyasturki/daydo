import { cva, type VariantProps } from 'class-variance-authority'

export type ButtonVariantProps = VariantProps<typeof buttonVariants>

export const buttonVariants = cva(
    [
        'inline-flex items-center justify-center',
        'whitespace-nowrap select-none',
        'disabled:pointer-events-none',

        'transition-colors',
        'gap-1 rounded-sm font-semibold',
    ],
    {
        defaultVariants: {
            intent: 'outline',
            size: 'md',
            isSquared: false,
            // disabledContrast: false,
        },
        variants: {
            intent: {
                outline: [
                    'border-2 shadow-brutal',

                    'border-gray-800 bg-gray-50 text-gray-950 shadow-gray-800 hover:bg-gray-200',

                    'dark:border-gray-400 dark:bg-gray-600 dark:text-gray-200 dark:shadow-gray-300 dark:hover:border-gray-500 dark:hover:bg-gray-700',

                    // FOCUS VISIBLE
                    'focus-visible:-translate-[3px] focus-visible:border-2 focus-visible:shadow-brutal-lg focus-visible:outline-none',
                    'focus-visible:border-accent-700 focus-visible:text-accent-800',
                    'dark:focus-visible:border-gray-300 dark:focus-visible:text-gray-50 dark:focus-visible:shadow-gray-400',
                    // ACTIVE
                    'active:translate-[3px] active:shadow-none',
                ],

                link: [
                    'px-0 font-normal hover:underline focus-visible:px-2 focus-visible:outline-1',

                    'text-gray-900 focus-visible:outline-gray-500',

                    'dark:text-gray-200 dark:hover:text-white dark:focus-visible:text-gray-50',
                ],

                none: null,
            },
            size: {
                xs: 'h-6 max-h-6 min-h-6 text-xs',
                sm: 'h-8 max-h-8 min-h-8',
                md: 'h-10 max-h-10 min-h-10',
                lg: 'h-12 max-h-12 min-h-12 text-lg',

                none: null,
            },
            isSquared: {
                true: null,
                false: 'gap-0 p-0',
            },
            // disabledContrast: {
            //     true: [
            //         'disabled:border-gray-400 disabled:bg-gray-200 disabled:text-gray-400 disabled:shadow-gray-400',

            //         'dark:disabled:border-gray-600 dark:disabled:bg-gray-900 dark:disabled:text-gray-500 dark:disabled:shadow-gray-600',
            //     ],
            //     false: null,
            // },
        },
        compoundVariants: [
            {
                size: 'xs',
                isSquared: true,
                class: 'w-6 max-w-6 min-w-6',
            },
            {
                size: 'sm',
                isSquared: true,
                class: 'w-8 max-w-8 min-w-8',
            },
            {
                size: 'md',
                isSquared: true,
                class: 'w-10 max-w-10 min-w-10',
            },
            {
                size: 'lg',
                isSquared: true,
                class: 'w-12 max-w-12 min-w-12',
            },
            {
                size: 'xs',
                isSquared: false,
                class: 'gap-0.5 px-1.5',
            },
            {
                size: 'sm',
                isSquared: false,
                class: 'gap-2 px-5',
            },
            {
                size: 'md',
                isSquared: false,
                class: 'gap-2 px-5',
            },
            {
                size: 'lg',
                isSquared: false,
                class: 'gap-2 px-6',
            },
        ],
    },
)
