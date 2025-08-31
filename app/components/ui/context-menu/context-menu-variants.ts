import type { VariantProps } from 'tailwind-variants'
import { tv } from 'tailwind-variants'

import { buttonVariants } from '~/components/ui/button/button-variants'

export type ContextMenuVariantProps = VariantProps<typeof contextMenuVariants>

export const contextMenuVariants = tv({
    slots: {
        content:
            'z-popover bg-background-dim min-w-[12rem] rounded-lg p-1 shadow-lg shadow-black/20',
        item: [
            buttonVariants.slots.outer,
            buttonVariants.variants.isGrouped.vertical.outer,
            'flex',
        ],
        itemInner: [buttonVariants.slots.inner],
        separator: 'bg-foreground/50 my-1 h-px',
        label: 'text-muted-foreground py-1.5 pl-6 text-sm font-semibold',
        leftIcon: 'absolute left-2 flex size-4 items-center justify-center',
    },
    defaultVariants: {
        intent: 'solid',
        size: 'sm',
    },
    variants: {
        intent: {
            solid: {
                itemInner: buttonVariants.variants.intent.solid.inner,
            },
        },
        size: {
            xs: {
                item: buttonVariants.variants.size.xs.outer,
                itemInner: buttonVariants.variants.size.xs.inner,
            },
            sm: {
                item: buttonVariants.variants.size.sm.outer,
                itemInner: buttonVariants.variants.size.sm.inner,
            },
            md: {
                item: buttonVariants.variants.size.md.outer,
                itemInner: buttonVariants.variants.size.md.inner,
            },
            lg: {
                item: buttonVariants.variants.size.lg.outer,
                itemInner: buttonVariants.variants.size.lg.inner,
            },
        },
    },
})
