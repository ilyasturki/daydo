import type { VariantProps } from 'tailwind-variants'

import { tv } from '~/utils/tailwind'

export type SeparatorVariantProps = VariantProps<typeof separatorVariants>

export const separatorVariants = tv({
    base: [
        'relative shrink-0',
        'data-[orientation=horizontal]:my-2 data-[orientation=vertical]:mx-2 data-[orientation=horizontal]:h-[1px] data-[orientation=vertical]:w-[1px]',
    ],
    defaultVariants: {
        size: 'full',
        color: 'default',
    },
    variants: {
        color: {
            none: undefined,
            default: 'bg-muted-foreground',
        },
        size: {
            partial: [
                'data-[orientation=vertical]:h-4/5 data-[orientation=horizontal]:w-4/5',
                'sm:data-[orientation=vertical]:h-3/5 sm:data-[orientation=horizontal]:w-3/5',
                'lg:data-[orientation=vertical]:h-2/5 lg:data-[orientation=horizontal]:w-2/5',
            ],
            full: 'data-[orientation=vertical]:h-full data-[orientation=horizontal]:w-full',
        },
    },
})

export type LabelSeparatorVariantProps = VariantProps<
    typeof labelSeparatorVariants
>
export const labelSeparatorVariants = tv({
    base: [
        'flex flex-shrink-0 items-center justify-center',
        'absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2',
        'bg-background text-muted-foreground',
    ],
    defaultVariants: {
        orientation: 'horizontal',
    },
    variants: {
        orientation: {
            vertical: 'w-[1px] px-1 py-2',
            horizontal: 'h-[1px] px-2 py-1',
        },
    },
})
