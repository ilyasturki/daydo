import type { VariantProps } from 'tailwind-variants'

import { buttonVariants } from '~/components/ui/button/button-variants'
import { tv } from '~/utils/tailwind'

export type CalendarVariantProps = VariantProps<typeof calendarVariants>

export const calendarVariants = tv({
    slots: {
        root: 'flex w-full flex-col gap-2',
        gridHead: 'flex flex-col gap-0.5 rounded border-2 shadow-brutal',
        bodyGridRow: 'group grid grid-cols-7',
        itemOuter: [
            buttonVariants.slots.outer,
            buttonVariants.variants.isGrouped.true.outer,
            'data-outside-view:[&>span]:brightness-80 data-outside-view:[&>span]:saturate-80',
            'data-today:[&>span]:pt-1.5 data-today:[&>span]:before:block',
        ],
        itemInner: [
            buttonVariants.slots.inner,
            'before:absolute before:top-1 before:hidden before:h-1 before:w-1 before:rounded-full before:bg-white',
        ],
    },
    defaultVariants: {
        intent: 'solid',
        size: 'sm',
    },
    variants: {
        intent: {
            solid: {
                gridHead: 'surface-solid',
                itemOuter: [
                    'data-selected:[&>span]:bg-solid-selected data-selected:[&>span]:text-solid-background',
                    'data-selected:[&>span]:before:bg-solid-background',
                ],
                itemInner: [
                    buttonVariants.variants.intent.solid.inner,
                    'before:bg-solid-selected',
                ],
            },
            primary: {
                gridHead: 'surface-primary',
                itemOuter: [
                    'data-selected:[&>span]:bg-primary-selected data-selected:[&>span]:text-primary-background',
                    'data-selected:[&>span]:before:bg-primary-background',
                ],
                itemInner: [
                    buttonVariants.variants.intent.primary.inner,
                    'before:bg-primary-selected',
                ],
            },
            secondary: {
                gridHead: 'surface-secondary',
                itemOuter: [
                    'data-selected:[&>span]:bg-secondary-selected data-selected:[&>span]:text-secondary-background',
                    'data-selected:[&>span]:before:bg-secondary-background',
                ],
                itemInner: [
                    buttonVariants.variants.intent.secondary.inner,
                    'before:bg-secondary-selected',
                ],
            },
            completed: {
                gridHead: 'surface-completed',
                itemOuter: [
                    'data-selected:[&>span]:bg-completed-selected data-selected:[&>span]:text-completed-background',
                    'data-selected:[&>span]:before:bg-completed-background',
                ],
                itemInner: [
                    buttonVariants.variants.intent.completed.inner,
                    'before:bg-completed-selected',
                ],
            },
            pending: {
                gridHead: 'surface-pending',
                itemOuter: [
                    'data-selected:[&>span]:bg-pending-selected data-selected:[&>span]:text-pending-background',
                    'data-selected:[&>span]:before:bg-pending-background',
                ],
                itemInner: [
                    buttonVariants.variants.intent.pending.inner,
                    'before:bg-pending-selected',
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
