import type { VariantProps } from 'tailwind-variants'

import { tv } from '~/utils/tailwind'

export type NavLinkVariantProps = VariantProps<typeof navLinkVariants>

export const navLinkVariants = tv({
    base: [
        'inline-flex items-center justify-center',
        'whitespace-nowrap select-none',

        'outline-solid-border focus-visible:outline-2',
        'transition duration-50',

        'rounded-sm font-medium',

        // 'ring-1 ring-red-600', // Uncomment for debugging
    ],
    defaultVariants: {
        intent: 'underline',
        size: 'md',
    },
    variants: {
        intent: {
            underline: 'text-solid-text hover:underline',
            vibrant: ['text-solid-text/40 hover:text-solid-text'],
        },
        size: {
            sm: 'gap-1 px-1.5 py-1 text-sm',
            md: 'gap-1 px-2 py-1.5 text-base',
            lg: 'gap-1 px-3 py-2 text-lg',
        },
    },
})
