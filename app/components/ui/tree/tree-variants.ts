import type { VariantProps } from 'tailwind-variants'
import { tv } from 'tailwind-variants'

import { buttonVariants } from '~/components/ui/button/button-variants'

export type TreeVariantProps = VariantProps<typeof treeVariants>

export const treeVariants = tv({
    slots: {
        root: [
            // For overlay
            'relative',
            'select-none',
        ],
        item: [
            buttonVariants.base,
            'flex justify-start',
            'fixed-h-7 gap-2 px-2 text-sm',
            'border-2 border-transparent', // to not shift text when showing border
            'outline-offset-0',

            'text-foreground bg-transparent',
            'data-selected:bg-background-4',
            'hover:bg-background-1 hover:border-background-3',
            'data-[dragging]:cursor-grabbing data-[dragging]:opacity-50',
        ],
    },
})
