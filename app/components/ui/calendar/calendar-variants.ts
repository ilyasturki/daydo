import type { VariantProps } from 'tailwind-variants'
import { tv } from 'tailwind-variants'

import { buttonVariants } from '~/components/ui/button/button-variants'

export type CalendarVariantProps = VariantProps<typeof calendarVariants>

export const calendarVariants = tv({
    slots: {
        root: 'flex w-full flex-col gap-2',
        bodyGridRow: 'group grid grid-cols-7',
        itemOuter: [
            buttonVariants.slots.outer,
            buttonVariants.variants.isGrouped.true.outer,
            'data-outside-view:[&>span]:brightness-90',
        ],
        itemInner: [buttonVariants.slots.inner],
    },
    defaultVariants: {
        intent: 'solid',
        size: 'sm',
    },
    variants: {
        intent: {
            solid: {
                root: undefined,
                itemOuter: [
                    buttonVariants.variants.intent.solid.outer,
                    // SELECTED
                    'data-selected:[&>span]:bg-gray-800 data-selected:[&>span]:text-gray-50',
                    'dark:data-selected:[&>span]:bg-gray-50 dark:data-selected:[&>span]:text-gray-900',
                    // TODAY
                    'data-today:[&>span]:pt-1.5 data-today:[&>span]:before:block data-today:[&>span]:before:bg-gray-800 data-selected:data-today:[&>span]:before:bg-gray-50 [&>span]:before:absolute [&>span]:before:top-1 [&>span]:before:hidden [&>span]:before:h-1 [&>span]:before:w-1 [&>span]:before:rounded-full [&>span]:before:bg-white',
                    'dark:data-today:[&>span]:before:bg-gray-50 dark:data-selected:data-today:[&>span]:before:bg-gray-800',
                ],
                itemInner: [buttonVariants.variants.intent.solid.inner],
            },
            primary: {
                root: 'border-primary-800',
                itemOuter: [
                    buttonVariants.variants.intent.primary.outer,
                    // SELECTED
                    'data-selected:[&>span]:bg-primary-800 data-selected:[&>span]:text-primary-50',
                    'dark:data-selected:[&>span]:bg-primary-50 dark:data-selected:[&>span]:text-primary-900',
                    // TODAY
                    'data-today:[&>span]:pt-1.5 data-today:[&>span]:before:block data-today:[&>span]:before:bg-primary-800 data-selected:data-today:[&>span]:before:bg-primary-50 [&>span]:before:absolute [&>span]:before:top-1 [&>span]:before:hidden [&>span]:before:h-1 [&>span]:before:w-1 [&>span]:before:rounded-full [&>span]:before:bg-white',
                    'dark:data-today:[&>span]:before:bg-primary-50 dark:data-selected:data-today:[&>span]:before:bg-primary-800',
                ],
                itemInner: [buttonVariants.variants.intent.primary.inner],
            },
            secondary: {
                root: 'border-secondary-800',
                itemOuter: [
                    buttonVariants.variants.intent.secondary.outer,
                    // SELECTED
                    'data-selected:[&>span]:bg-secondary-800 data-selected:[&>span]:text-secondary-50',
                    'dark:data-selected:[&>span]:bg-secondary-50 dark:data-selected:[&>span]:text-secondary-900',
                    // TODAY
                    'data-today:[&>span]:pt-1.5 data-today:[&>span]:before:block data-today:[&>span]:before:bg-secondary-800 data-selected:data-today:[&>span]:before:bg-secondary-50 [&>span]:before:absolute [&>span]:before:top-1 [&>span]:before:hidden [&>span]:before:h-1 [&>span]:before:w-1 [&>span]:before:rounded-full [&>span]:before:bg-white',
                    'dark:data-today:[&>span]:before:bg-secondary-50 dark:data-selected:data-today:[&>span]:before:bg-secondary-800',
                ],
                itemInner: [buttonVariants.variants.intent.secondary.inner],
            },
            completed: {
                root: 'border-completed-800',
                itemOuter: [
                    buttonVariants.variants.intent.completed.outer,
                    // SELECTED
                    'data-selected:[&>span]:bg-completed-800 data-selected:[&>span]:text-completed-50',
                    'dark:data-selected:[&>span]:bg-completed-50 dark:data-selected:[&>span]:text-completed-900',
                    // TODAY
                    'data-today:[&>span]:pt-1.5 data-today:[&>span]:before:block data-today:[&>span]:before:bg-completed-800 data-selected:data-today:[&>span]:before:bg-completed-50 [&>span]:before:absolute [&>span]:before:top-1 [&>span]:before:hidden [&>span]:before:h-1 [&>span]:before:w-1 [&>span]:before:rounded-full [&>span]:before:bg-white',
                    'dark:data-today:[&>span]:before:bg-completed-50 dark:data-selected:data-today:[&>span]:before:bg-completed-800',
                ],
                itemInner: [buttonVariants.variants.intent.completed.inner],
            },
            pending: {
                root: 'border-pending-800',
                itemOuter: [
                    buttonVariants.variants.intent.pending.outer,
                    // SELECTED
                    'data-selected:[&>span]:bg-pending-800 data-selected:[&>span]:text-pending-50',
                    'dark:data-selected:[&>span]:bg-pending-50 dark:data-selected:[&>span]:text-pending-900',
                    // TODAY
                    'data-today:[&>span]:pt-1.5 data-today:[&>span]:before:block data-today:[&>span]:before:bg-pending-800 data-selected:data-today:[&>span]:before:bg-pending-50 [&>span]:before:absolute [&>span]:before:top-1 [&>span]:before:hidden [&>span]:before:h-1 [&>span]:before:w-1 [&>span]:before:rounded-full [&>span]:before:bg-white',
                    'dark:data-today:[&>span]:before:bg-pending-50 dark:data-selected:data-today:[&>span]:before:bg-pending-800',
                ],
                itemInner: [buttonVariants.variants.intent.pending.inner],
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
