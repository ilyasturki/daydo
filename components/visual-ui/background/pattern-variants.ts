type ObjectValues<T> = T[keyof T]

export const PATTERN_BACKGROUND_DIRECTION = {
    Top: 'top',
    Bottom: 'bottom',
    Left: 'left',
    Right: 'right',
    TopLeft: 'top-left',
    TopRight: 'top-right',
    BottomLeft: 'bottom-left',
    BottomRight: 'bottom-right',
} as const

export type PatternBackgroundDirection = ObjectValues<
    typeof PATTERN_BACKGROUND_DIRECTION
>

export type BackgroundPatternProps = {
    class?: HTMLAttributes['class']
    animate?: boolean
    direction?: PatternBackgroundDirection
    variant?: PatternBackgroundVariants['variant']
    size?: PatternBackgroundVariants['size']
    mask?: PatternBackgroundMaskVariants['mask']
    speed?: ObjectValues<typeof PATTERN_BACKGROUND_SPEED>
}

export const PATTERN_BACKGROUND_VARIANT = {
    Grid: 'grid',
    Dot: 'dot',
    BigDot: 'big-dot',
} as const

export const PATTERN_BACKGROUND_SPEED = {
    Default: 25000,
    Slow: 50000,
    Fast: 10000,
} as const

export const patternBackgroundVariants = tv({
    base: 'relative text-clip',
    defaultVariants: {
        variant: 'grid',
        size: 'md',
    },
    variants: {
        variant: {
            [PATTERN_BACKGROUND_VARIANT.Grid]:
                'bg-[linear-gradient(to_right,oklch(from_var(--foreground)_l_c_h_/_0.2)_1px,transparent_1px),linear-gradient(to_bottom,oklch(from_var(--foreground)_l_c_h_/_0.2)_1px,transparent_1px)]',
            [PATTERN_BACKGROUND_VARIANT.Dot]:
                'bg-[radial-gradient(oklch(from_var(--foreground)_l_c_h_/_0.3)_1px,transparent_1px)]',
            [PATTERN_BACKGROUND_VARIANT.BigDot]:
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

export type PatternBackgroundVariants = VariantProps<
    typeof patternBackgroundVariants
>

export const PATTERN_BACKGROUND_MASK = {
    Ellipse: 'ellipse',
    EllipseTop: 'ellipse-top',
} as const

export const patternBackgroundMaskVariants = tv({
    base: 'bg-background-50',
    variants: {
        mask: {
            [PATTERN_BACKGROUND_MASK.Ellipse]:
                '[mask-image:radial-gradient(ellipse_at_center,transparent,black_95%)]',
            [PATTERN_BACKGROUND_MASK.EllipseTop]:
                '[mask-image:radial-gradient(ellipse_at_top,transparent,black_95%)]',
        },
    },
    defaultVariants: {
        mask: 'ellipse',
    },
})

export type PatternBackgroundMaskVariants = VariantProps<
    typeof patternBackgroundMaskVariants
>
