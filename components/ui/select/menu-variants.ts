export type MenuVariantProps = VariantProps<typeof menuVariants>

export const menuVariants = tv({
    slots: {
        content: 'min-w-[calc(var(--reka-select-trigger-width)+32px)]',
        group: 'mx-4 mb-4 shadow-lg',
        item: [
            'flex w-full items-center justify-between',
            'whitespace-nowrap select-none',
            'disabled:pointer-events-none',

            'relative',
            'transition duration-50',

            'rounded-sm font-semibold',
            'border-2 shadow-brutal',
            'focus-visible:outline-none',
        ],
    },
    defaultVariants: {
        intent: 'outline',
        size: 'md',
    },
    variants: {
        intent: {
            outline: {
                item: [
                    // LIGHT
                    'border-gray-800 bg-gray-50 text-gray-950 shadow-gray-800',

                    // DARK
                    'dark:border-gray-400 dark:bg-gray-600 dark:text-gray-200 dark:shadow-gray-300',

                    // HIGHLIGHTED
                    'data-highlighted:translate-[3px] data-highlighted:bg-gray-200 data-highlighted:shadow-none dark:data-highlighted:bg-gray-700',

                    // GROUP
                    'not-first:rounded-t-none not-first:border-t-1 not-last:rounded-b-none not-last:border-b-1',
                ],
            },
        },
        size: {
            xs: {
                item: 'h-fixed-6 gap-0.5 px-1.5 text-xs',
            },
            sm: {
                item: 'h-fixed-8 gap-1 px-1.5 text-sm',
            },
            md: {
                item: 'h-fixed-10 gap-1 px-2 text-base',
            },
            lg: {
                item: 'h-fixed-12 gap-1 px-3 text-lg',
            },
        },
    },
})
