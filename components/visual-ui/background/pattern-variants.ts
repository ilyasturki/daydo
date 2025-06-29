export const patternBackgroundVariants = tv({
    base: 'relative text-clip',
    defaultVariants: {
        variant: 'grid',
        size: 'md',
    },
    variants: {
        variant: {
            unset: undefined,
            grid: 'bg-[linear-gradient(to_right,oklch(from_var(--foreground)_l_c_h_/_0.2)_1px,transparent_1px),linear-gradient(to_bottom,oklch(from_var(--foreground)_l_c_h_/_0.2)_1px,transparent_1px)]',
            dot: 'bg-[radial-gradient(oklch(from_var(--foreground)_l_c_h_/_0.3)_1px,transparent_1px)]',
            bigDot: 'bg-[radial-gradient(oklch(from_var(--foreground)_l_c_h_/_0.3)_3px,transparent_3px)]',
        },
        size: {
            xs: 'bg-[size:8px_8px]',
            sm: 'bg-[size:16px_16px]',
            md: 'bg-[size:24px_24px]',
            lg: 'bg-[size:32px_32px]',
        },
    },
})

export type PatternBackgroundVariants = VariantProps<
    typeof patternBackgroundVariants
>

export const patternBackgroundMaskVariants = tv({
    base: 'bg-background-50',
    defaultVariants: {
        mask: 'ellipse',
    },
    variants: {
        mask: {
            unset: undefined,
            ellipse:
                '[mask-image:radial-gradient(ellipse_at_center,transparent,black_80%)]',
            ellipseTop:
                '[mask-image:radial-gradient(ellipse_at_top,transparent,black_80%)]',
        },
    },
})

export type PatternBackgroundMaskVariants = VariantProps<
    typeof patternBackgroundMaskVariants
>
