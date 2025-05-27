import { buttonVariants } from '@/components/ui/button/button-variants'

export const calendarVariants = tv({
    slots: {
        root: [
            'flex w-full flex-col gap-5',
            'rounded border-2 bg-white p-2 dark:bg-gray-800',
        ],
        header: 'flex items-center justify-between gap-3',
        headGridRow: 'grid grid-cols-7',
        bodyGridRow: 'group grid grid-cols-7',
        cell: undefined,
        itemOuter: [
            buttonVariants.slots.outer,
            buttonVariants.variants.isGrouped.true.outer,
        ],
        itemInner: [buttonVariants.slots.inner],
    },
    defaultVariants: {
        intent: 'outline',
        size: 'sm',
    },
    variants: {
        intent: {
            outline: {
                itemOuter: [
                    buttonVariants.variants.intent.outline.outer,
                    // SELECTED
                    'data-selected:[&>span]:bg-gray-800 data-selected:[&>span]:text-gray-50',
                    'dark:data-selected:[&>span]:bg-gray-50 dark:data-selected:[&>span]:text-gray-900',
                    // OUTSIDE VIEW
                    'data-outside-view:[&>span]:border-gray-500 data-outside-view:[&>span]:bg-gray-200 data-outside-view:[&>span]:text-gray-500',
                    'dark:data-outside-view:[&>span]:border-gray-400 dark:data-outside-view:[&>span]:bg-gray-700 dark:data-outside-view:[&>span]:text-gray-400',
                    // TODAY
                    '[&>span]:before:absolute [&>span]:before:top-1 [&>span]:before:hidden [&>span]:before:h-1 [&>span]:before:w-1 [&>span]:before:rounded-full [&>span]:before:bg-white data-today:[&>span]:pt-1.5 data-today:[&>span]:before:block data-today:[&>span]:before:bg-gray-800 data-selected:data-today:[&>span]:before:bg-gray-50',
                    'dark:data-today:[&>span]:before:bg-gray-50 dark:data-selected:data-today:[&>span]:before:bg-gray-800',
                ],
                itemInner: [buttonVariants.variants.intent.outline.inner],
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
