import { buttonVariants } from '@/components/ui/button/button-variants'

export type MenuVariantProps = VariantProps<typeof menuVariants>

export const menuVariants = tv({
    slots: {
        content: 'min-w-[calc(var(--reka-select-trigger-width)+32px)]',
        group: 'mx-4 mb-4',
        itemOuter: [
            buttonVariants.slots.outer,
            buttonVariants.variants.isGrouped.vertical.outer,
            'flex',
        ],
        itemInner: [buttonVariants.slots.inner, 'justify-between'],
    },
    defaultVariants: {
        intent: 'outline',
        size: 'md',
    },
    variants: {
        intent: {
            outline: {
                itemOuter:
                    // HIGHLIGHTED
                    // 'data-highlighted:translate-[3px] data-highlighted:bg-gray-200 data-highlighted:shadow-none dark:data-highlighted:bg-gray-700',
                    'data-highlighted:[&>span]:bg-gray-200 data-highlighted:[&>span]:dark:bg-gray-700',
                itemInner: [
                    buttonVariants.variants.intent.outline.inner,
                    'hover:bg-gray-50 hover:dark:bg-gray-600',
                ],
            },
        },
        size: {
            xs: {
                itemOuter: buttonVariants.variants.size.xs.outer,
                itemInner: buttonVariants.variants.size.xs.inner,
            },
            sm: {
                itemOuter: buttonVariants.variants.size.sm.outer,
                itemInner: buttonVariants.variants.size.sm.inner,
            },
            md: {
                itemOuter: buttonVariants.variants.size.md.outer,
                itemInner: buttonVariants.variants.size.md.inner,
            },
            lg: {
                itemOuter: buttonVariants.variants.size.lg.outer,
                itemInner: buttonVariants.variants.size.lg.inner,
            },
        },
    },
})
