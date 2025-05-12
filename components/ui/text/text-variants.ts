import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export type TextVariantProps = VariantProps<typeof textVariants>
export const textVariants = cva('', {
    defaultVariants: {
        intent: 'default',
        size: 'md',
    },
    variants: {
        intent: {
            none: undefined,
            default: 'font-light text-primary-900 dark:text-primary-100',

            title: 'font-semibold text-primary-950 dark:text-white',
            subtitle: 'font-medium text-primary-950 dark:text-primary-50',

            accent: 'text-accent-700 dark:text-accent-200',
            muted: 'text-primary-400 dark:text-primary-500',
            error: 'text-red-600 dark:text-red-400',
        },
        size: {
            xs: 'text-xs',
            sm: 'text-sm',
            md: 'text-base',
            lg: 'text-lg',
            xl: 'text-xl',
            xxl: 'text-2xl',
        },
    },
})
