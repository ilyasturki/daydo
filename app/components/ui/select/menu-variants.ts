import type { VariantProps } from 'tailwind-variants'
import { tv } from 'tailwind-variants'

import { buttonVariants } from '~/components/ui/button/button-variants'

export type MenuVariantProps = VariantProps<typeof menuVariants>

export const menuVariants = tv({
    slots: {
        content: 'z-50min-w-[calc(var(--reka-select-trigger-width)+32px)]',
        group: 'mx-4 mb-4',
        itemOuter: [
            buttonVariants.slots.outer,
            buttonVariants.variants.isGrouped.vertical.outer,
            'flex',
        ],
        itemInner: [buttonVariants.slots.inner, 'justify-between'],
        itemText: 'overflow-hidden text-ellipsis',
    },
    defaultVariants: {
        intent: 'solid',
        size: 'md',
    },
    variants: {
        intent: {
            solid: {
                itemOuter:
                    // HIGHLIGHTED
                    'data-highlighted:[&>span]:bg-gray-200 data-highlighted:[&>span]:dark:bg-gray-700',
                itemInner: [
                    buttonVariants.variants.intent.solid.inner,
                    'hover:bg-gray-50 hover:dark:bg-gray-600',
                ],
            },
            primary: {
                itemOuter:
                    // HIGHLIGHTED
                    'data-highlighted:[&>span]:bg-primary-200 data-highlighted:[&>span]:dark:bg-primary-700',
                itemInner: [
                    buttonVariants.variants.intent.primary.inner,
                    'hover:bg-primary-50 hover:dark:bg-primary-600',
                ],
            },
            secondary: {
                itemOuter:
                    // HIGHLIGHTED
                    'data-highlighted:[&>span]:bg-secondary-200 data-highlighted:[&>span]:dark:bg-secondary-700',
                itemInner: [
                    buttonVariants.variants.intent.secondary.inner,
                    'hover:bg-secondary-50 hover:dark:bg-secondary-600',
                ],
            },
            completed: {
                itemOuter:
                    // HIGHLIGHTED
                    'data-highlighted:[&>span]:bg-completed-200 data-highlighted:[&>span]:dark:bg-completed-700',
                itemInner: [
                    buttonVariants.variants.intent.completed.inner,
                    'hover:bg-completed-50 hover:dark:bg-completed-600',
                ],
            },
            pending: {
                itemOuter:
                    // HIGHLIGHTED
                    'data-highlighted:[&>span]:bg-pending-200 data-highlighted:[&>span]:dark:bg-pending-700',
                itemInner: [
                    buttonVariants.variants.intent.pending.inner,
                    'hover:bg-pending-50 hover:dark:bg-pending-600',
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
