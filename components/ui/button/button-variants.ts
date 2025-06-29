export type ButtonVariantProps = VariantProps<typeof buttonVariants>

export const buttonVariants = tv({
    slots: {
        outer: [
            'inline-flex rounded-sm focus-visible:outline-none',
            // 'ring-1 ring-red-600', // Uncomment for debugging
        ],
        inner: [
            'flex items-center justify-center',
            'whitespace-nowrap select-none',
            'disabled:pointer-events-none',

            'transition duration-50',
            'h-full w-full',

            'rounded-sm font-semibold',
        ],
    },
    defaultVariants: {
        intent: 'solid',
        size: 'md',
        isSquared: false,
        isGrouped: false,
    },
    variants: {
        intent: {
            unset: null,

            solid: {
                inner: [
                    'border-2 shadow-brutal',

                    // LIGHT
                    'border-gray-800 bg-gray-50 text-gray-950 shadow-gray-800',

                    // DARK
                    'dark:border-gray-400 dark:bg-gray-600 dark:text-gray-200 dark:shadow-gray-300',

                    // HOVER
                    'hover:bg-gray-200 hover:dark:bg-gray-700',
                    // ACTIVE
                    'active:translate-[3px] active:shadow-none',
                    ,
                ],
                outer: [
                    // FOCUS VISIBLE
                    'focus-visible:[&>span]:-translate-[3px] focus-visible:[&>span]:shadow-brutal-lg',
                ],
            },

            accent: {
                inner: [
                    'border-2 shadow-brutal',

                    // LIGHT
                    'border-accent-800 bg-accent-50 text-accent-900 shadow-accent-800',

                    // DARK
                    'dark:border-accent-300 dark:bg-accent-600 dark:text-accent-100 dark:shadow-accent-100',

                    // HOVER
                    'hover:bg-accent-200 hover:dark:bg-accent-700',
                    // ACTIVE
                    'active:translate-[3px] active:shadow-none',
                    ,
                ],
                outer: [
                    // FOCUS VISIBLE
                    'focus-visible:[&>span]:-translate-[3px] focus-visible:[&>span]:shadow-brutal-lg',
                ],
            },

            secondary: {
                inner: [
                    'border-2 shadow-brutal',

                    // LIGHT
                    'border-secondary-800 bg-secondary-50 text-secondary-900 shadow-secondary-800',

                    // DARK
                    'dark:border-secondary-300 dark:bg-secondary-600 dark:text-secondary-100 dark:shadow-secondary-100',

                    // HOVER
                    'hover:bg-secondary-100 hover:dark:bg-secondary-700',
                    // ACTIVE
                    'active:translate-[3px] active:shadow-none',
                    ,
                ],
                outer: [
                    // FOCUS VISIBLE
                    'focus-visible:[&>span]:-translate-[3px] focus-visible:[&>span]:shadow-brutal-lg',
                ],
            },

            tertiary: {
                inner: [
                    'border-2 shadow-brutal',

                    // LIGHT
                    'border-tertiary-800 bg-tertiary-50 text-tertiary-900 shadow-tertiary-800',

                    // DARK
                    'dark:border-tertiary-300 dark:bg-tertiary-600 dark:text-tertiary-100 dark:shadow-tertiary-100',

                    // HOVER
                    'hover:bg-tertiary-200 hover:dark:bg-tertiary-700',
                    // ACTIVE
                    'active:translate-[3px] active:shadow-none',
                    ,
                ],
                outer: [
                    // FOCUS VISIBLE
                    'focus-visible:[&>span]:-translate-[3px] focus-visible:[&>span]:shadow-brutal-lg',
                ],
            },

            destructive: {
                inner: [
                    'border-2 shadow-brutal',

                    // LIGHT
                    'border-red-800 bg-red-50 text-red-950 shadow-red-800',

                    // DARK
                    'dark:border-red-300 dark:bg-red-600 dark:text-red-100 dark:shadow-red-100',

                    // HOVER
                    'hover:bg-red-200 hover:dark:bg-red-700',
                    // ACTIVE
                    'active:translate-[3px] active:shadow-none',
                    ,
                ],
                outer: [
                    // FOCUS VISIBLE
                    'focus-visible:[&>span]:-translate-[3px] focus-visible:[&>span]:shadow-brutal-lg',
                ],
            },

            link: {
                inner: [
                    'px-0 hover:underline focus-visible:px-2 focus-visible:outline-1',

                    'text-gray-900 focus-visible:outline-gray-500',

                    'dark:text-gray-200 dark:hover:text-white dark:focus-visible:text-gray-50',
                ],
                outer: 'focus-visible:[&>span]:ring-2 focus-visible:[&>span]:ring-offset-3',
            },

            lighted: {
                inner: [
                    'text-gray-400 hover:text-gray-950',
                    'dark:text-gray-500 dark:hover:text-gray-50',

                    'focus-visible:underline focus-visible:outline-none',
                    'focus-visible:text-gray-950',
                    'dark:focus-visible:text-gray-50',
                ],
                outer: 'focus-visible:[&>span]:ring-2 focus-visible:[&>span]:ring-offset-3',
            },

            ghost: {
                inner: ['hover:bg-gray-200', 'dark:hover:bg-gray-700'],
                outer: 'focus-visible:[&>span]:ring-2 focus-visible:[&>span]:ring-offset-3',
            },

            github: {
                inner: [
                    'border-2 shadow-brutal',

                    // LIGHT
                    'border-gray-900 bg-gray-300 text-gray-900 shadow-gray-900',
                    // DARK
                    'dark:border-gray-200 dark:bg-gray-800 dark:text-gray-50 dark:shadow-gray-50',
                    // HOVER
                    'hover:bg-gray-300 dark:hover:bg-gray-700',

                    // ACTIVE
                    'active:translate-[3px] active:shadow-none',
                ],
                outer: [
                    // FOCUS VISIBLE
                    'focus-visible:[&>span]:-translate-[3px] focus-visible:[&>span]:shadow-brutal-lg',
                ],
            },

            google: {
                inner: [
                    'border-2 shadow-brutal',

                    // LIGHT
                    'border-red-800 bg-red-100 text-red-950 shadow-red-900',
                    // DARK
                    'dark:border-red-200 dark:bg-red-700 dark:text-red-50 dark:shadow-red-50',
                    // HOVER
                    'hover:bg-red-100 dark:hover:bg-red-600',

                    // ACTIVE
                    'active:translate-[3px] active:shadow-none',
                ],
                outer: [
                    // FOCUS VISIBLE
                    'focus-visible:[&>span]:-translate-[3px] focus-visible:[&>span]:shadow-brutal-lg',
                ],
            },
        },
        size: {
            xs: { outer: 'h-fixed-6', inner: 'gap-0.5 px-1.5 text-xs' },
            sm: { outer: 'h-fixed-8', inner: 'gap-1 px-1.5 text-sm' },
            md: { outer: 'h-fixed-10', inner: 'gap-1 px-2 text-base' },
            lg: { outer: 'h-fixed-12', inner: 'gap-1 px-3 text-lg' },
        },
        isGrouped: {
            true: {
                outer: [
                    'relative',
                    // OUTER rounded for clickable area
                    'not-first:rounded-s-none not-last:rounded-e-none',
                    'not-first:rounded-s-none not-last:rounded-e-none',
                    // INNER
                    'not-first:*:rounded-s-none not-first:*:border-s-1 not-last:*:rounded-e-none not-last:*:border-e-1',
                    'group-not-first:*:rounded-t-none group-not-first:*:border-t-1 group-not-last:*:rounded-b-none group-not-last:*:border-b-1',
                ],
            },
            vertical: {
                outer: [
                    'relative',
                    // OUTER rounded for clickable area
                    'not-first:rounded-t-none not-last:rounded-b-none',
                    'not-first:rounded-t-none not-last:rounded-b-none',
                    // INNER
                    'not-first:*:rounded-t-none not-first:*:border-t-1 not-last:*:rounded-b-none not-last:*:border-b-1',
                    'group-not-first:*:rounded-s-none group-not-first:*:border-s-1 group-not-last:*:rounded-e-none group-not-last:*:border-e-1',
                ],
            },
            false: undefined,
        },
        isSquared: {
            true: { outer: 'aspect-square', inner: 'p-0' },
            false: undefined,
        },
    },
})
