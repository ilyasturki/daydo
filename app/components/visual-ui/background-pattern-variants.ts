import type { VariantProps } from 'tailwind-variants'

import { tv } from '~/utils/tailwind'

export type PatternBackgroundVariants = VariantProps<
    typeof patternBackgroundVariants
>

export const patternBackgroundVariants = tv({
    base: 'absolute inset-0 -z-10 text-clip',
    defaultVariants: {
        intent: 'grid',
        size: 'md',
    },
    variants: {
        intent: {
            unset: undefined,
            grid: 'bg-[linear-gradient(to_right,oklch(from_var(--foreground)_l_c_h_/_0.2)_1px,transparent_1px),linear-gradient(to_bottom,oklch(from_var(--foreground)_l_c_h_/_0.2)_1px,transparent_1px)]',
            dot: 'bg-[radial-gradient(oklch(from_var(--foreground)_l_c_h_/_0.3)_1px,transparent_1px)]',
            'big-dot':
                'bg-[radial-gradient(oklch(from_var(--foreground)_l_c_h_/_0.3)_3px,transparent_3px)]',
        },
        size: {
            xs: 'bg-[size:8px_8px]',
            sm: 'bg-[size:16px_16px]',
            md: 'bg-[size:24px_24px]',
            lg: 'bg-[size:32px_32px]',
        },
    },
})

export type PatternBackgroundMaskVariants = VariantProps<
    typeof patternBackgroundMaskVariants
>

export const patternBackgroundMaskVariants = tv({
    base: 'pointer-events-none absolute inset-0 flex items-center justify-center bg-background',
    defaultVariants: {
        mask: 'ellipse',
    },
    variants: {
        mask: {
            unset: undefined,
            ellipse:
                '[mask-image:radial-gradient(ellipse_at_center,transparent,black_80%)]',
            'ellipse-top':
                '[mask-image:radial-gradient(ellipse_at_top,transparent,black_80%)]',
        },
    },
})
