import type { VariantProps } from 'tailwind-variants'

import { tv } from '~/utils/tailwind'

export type NavLinkVariantProps = VariantProps<typeof navLinkVariants>

export const navLinkVariants = tv({
    base: [
        'inline-flex items-center justify-center',
        'whitespace-nowrap select-none',

        'focus-visible:outline-none',
        'transition duration-50',

        'rounded-sm font-semibold',
    ],
    defaultVariants: {
        intent: 'underline',
        size: 'md',
    },
    variants: {
        intent: {
            underline: [
                'px-0 hover:underline focus-visible:px-2 focus-visible:outline-1',

                'text-gray-900 focus-visible:outline-gray-500',

                'dark:text-gray-200 dark:hover:text-white dark:focus-visible:text-gray-50',

                'focus-visible:ring-2 focus-visible:ring-offset-3',
            ],
            vibrant: [
                'text-gray-400 hover:text-gray-950',
                'dark:text-gray-500 dark:hover:text-gray-50',

                'focus-visible:underline focus-visible:outline-none',
                'focus-visible:text-gray-950',
                'dark:focus-visible:text-gray-50',

                'focus-visible:ring-2 focus-visible:ring-offset-3',
            ],
        },
        size: {
            xs: 'fixed-h-6 gap-0.5 px-1.5 text-xs',
            sm: 'fixed-h-8 gap-1 px-1.5 text-sm',
            md: 'fixed-h-10 gap-1 px-2 text-base',
            lg: 'fixed-h-12 gap-1 px-3 text-lg',
        },
    },
})
