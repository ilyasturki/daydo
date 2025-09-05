import type { VariantProps } from 'tailwind-variants'

import { tv } from '~/utils/tailwind'

export type TextVariantProps = VariantProps<typeof textVariants>

export const textVariants = tv({
    base: 'inline-flex gap-1',
    defaultVariants: {
        intent: 'default',
        size: 'md',
    },
    variants: {
        intent: {
            none: undefined,
            default: 'font-medium text-gray-900 dark:text-gray-100',

            title: 'font-bold text-gray-950 dark:text-white',
            subtitle: 'font-semibold text-gray-950 dark:text-gray-50',

            secondary: 'text-secondary-700 dark:text-secondary-200 font-medium',
            muted: 'font-semibold text-gray-400 dark:text-gray-500',
            error: 'font-medium text-red-600 dark:text-red-400',
        },
        size: {
            xs: 'text-xs',
            sm: 'text-sm',
            md: 'text-base',
            lg: 'text-lg',
            xl: 'text-xl',
            '2xl': 'text-2xl',
            '3xl': 'text-3xl',
        },
    },
})
