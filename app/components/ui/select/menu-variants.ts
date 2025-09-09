import type { VariantProps } from 'tailwind-variants'

import { buttonVariants } from '~/components/ui/button/button-variants'
import { tv } from '~/utils/tailwind'

export type MenuVariantProps = VariantProps<typeof menuVariants>

export const menuVariants = tv({
    slots: {
        content: 'z-50 min-w-[calc(var(--reka-select-trigger-width)+32px)]',
        group: 'mx-4 mb-4',
        itemOuter: [
            'flex rounded-sm focus-visible:outline-none',
            'disabled:pointer-events-none disabled:opacity-70',
            buttonVariants.variants.isGrouped.vertical.outer,
            'data-highlighted:[&>span]:brightness-85 data-highlighted:[&>span]:saturate-150 data-highlighted:[&>span]:dark:brightness-150',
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
                itemInner: buttonVariants.variants.intent.solid.inner,
            },
            primary: {
                itemInner: buttonVariants.variants.intent.primary.inner,
            },
            secondary: {
                itemInner: buttonVariants.variants.intent.secondary.inner,
            },
            completed: {
                itemInner: buttonVariants.variants.intent.completed.inner,
            },
            pending: {
                itemInner: buttonVariants.variants.intent.pending.inner,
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
