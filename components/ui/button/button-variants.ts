export type ButtonVariantProps = VariantProps<typeof buttonVariants>

export const buttonVariants = tv({
    slots: {
        outer: [
            //
            'rounded-sm',
            // 'ring-1 ring-red-600',
        ],
        inner: [
            'inline-flex items-center justify-center',
            'whitespace-nowrap select-none',
            'disabled:pointer-events-none',

            'transition duration-50',

            'rounded-sm font-semibold',
            'h-full w-full align-top',
        ],
    },
    defaultVariants: {
        intent: 'outline',
        size: 'md',
        isSquared: false,
        isGrouped: false,
    },
    variants: {
        intent: {
            unset: null,

            outline: {
                inner: [
                    'border-2 shadow-brutal',

                    // LIGHT
                    'border-gray-800 bg-gray-50 text-gray-950 shadow-gray-800',

                    // DARK
                    'dark:border-gray-400 dark:bg-gray-600 dark:text-gray-200 dark:shadow-gray-300',

                    // HOVER
                    // 'hover:translate-[3px] hover:shadow-none',
                    // ACTIVE
                    'active:translate-[3px] active:shadow-none',
                    // 'active:bg-gray-100 active:shadow-sm active:dark:bg-gray-700',
                    // FOCUS VISIBLE
                    'focus-visible:translate-[3px] focus-visible:shadow-none focus-visible:outline-none',
                    'focus-visible:ring-2 focus-visible:ring-offset-3',
                ],
            },

            link: {
                inner: [
                    'px-0 hover:underline focus-visible:px-2 focus-visible:outline-1',

                    'text-gray-900 focus-visible:outline-gray-500',

                    'dark:text-gray-200 dark:hover:text-white dark:focus-visible:text-gray-50',
                ],
            },

            lighted: {
                inner: [
                    'text-gray-400 hover:text-gray-950',
                    'dark:text-gray-500 dark:hover:text-gray-50',

                    'focus-visible:underline focus-visible:outline-none',
                    'focus-visible:text-gray-950',
                    'dark:focus-visible:text-gray-50',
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
                // inner: [
                //     'relative',
                //     'not-first:rounded-s-none not-first:border-s-1 not-last:rounded-e-none not-last:border-e-1',
                //     'group-not-first:rounded-t-none group-not-first:border-t-1 group-not-last:rounded-b-none group-not-last:border-b-1',
                // ],
            },
            false: undefined,
        },
        isSquared: {
            true: { outer: 'aspect-square', inner: 'p-0' },
            false: undefined,
        },
    },
})
