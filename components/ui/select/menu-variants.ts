import { buttonVariants } from '@/components/ui/button/button-variants'

export type MenuVariantProps = VariantProps<typeof menuVariants>

export const menuVariants = tv({
    slots: {
        content: 'min-w-[calc(var(--reka-select-trigger-width)+32px)]',
        group: 'mx-4 mb-4 shadow-lg',
        item: [
            'flex items-center justify-between',
            'whitespace-nowrap select-none',
            'disabled:pointer-events-none',

            'relative',
            'transition duration-50',
            'w-full',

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

                    // HOVER
                    'hover:bg-gray-200 hover:dark:bg-gray-700',
                    // ACTIVE
                    'active:translate-[3px] active:shadow-none',

                    // HIGHLIGHTED
                    // 'data-highlighted:translate-[3px] data-highlighted:bg-gray-200 data-highlighted:shadow-none dark:data-highlighted:bg-gray-700',

                    // GROUP
                    'not-first:rounded-t-none not-first:border-t-1 not-last:rounded-b-none not-last:border-b-1',
                ],
            },
        },
        size: {
            xs: {
                item: [
                    buttonVariants.variants.size.xs.outer,
                    buttonVariants.variants.size.xs.inner,
                ],
            },
            sm: {
                item: [
                    buttonVariants.variants.size.sm.outer,
                    buttonVariants.variants.size.sm.inner,
                ],
            },
            md: {
                item: [
                    buttonVariants.variants.size.md.outer,
                    buttonVariants.variants.size.md.inner,
                ],
            },
            lg: {
                item: [
                    buttonVariants.variants.size.lg.outer,
                    buttonVariants.variants.size.lg.inner,
                ],
            },
        },
    },
})
