import type { VariantProps } from 'tailwind-variants'

import { tv } from '~/utils/tailwind'

export type SeparatorVariantProps = VariantProps<typeof separatorVariants>

export const separatorVariants = tv({
    base: [
        'relative shrink-0',
        'data-[orientation=horizontal]:my-2 data-[orientation=horizontal]:h-[1px] data-[orientation=vertical]:mx-2 data-[orientation=vertical]:w-[1px]',
    ],
    defaultVariants: {
        color: 'default',
        size: 'full',
    },
    variants: {
        color: {
            none: undefined,
            default: 'bg-muted-foreground',
        },
        size: {
            unset: undefined,
            partial: [
                'data-[orientation=horizontal]:w-4/5 data-[orientation=vertical]:h-4/5',
                'sm:data-[orientation=horizontal]:w-3/5 sm:data-[orientation=vertical]:h-3/5',
                'lg:data-[orientation=horizontal]:w-2/5 lg:data-[orientation=vertical]:h-2/5',
            ],
            full: 'data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full',
        },
    },
})
