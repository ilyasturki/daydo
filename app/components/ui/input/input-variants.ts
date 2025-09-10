import type { VariantProps } from 'tailwind-variants'

import { tv } from '~/utils/tailwind'

export type InputVariantProps = VariantProps<typeof inputVariants>

export const inputVariants = tv({
    base: [
        'flex',
        'select-none',
        'disabled:cursor-not-allowed',
        'focus-visible:outline-none',

        'transition duration-50',

        'rounded-sm font-medium',
        'border-2 shadow-brutal',

        // FOCUS
        'focus:shadow-brutal-md',

        // INVALID
        'aria-invalid:border-destructive-border aria-invalid:bg-destructive-background aria-invalid:text-destructive-text aria-invalid:shadow-destructive-shadow aria-invalid:hover:bg-destructive-hover/50',
        // READ-ONLY
        'read-only:text-gray-500',
        'dark:read-only:text-gray-500',
        // DISABLED
        'disabled:opacity-70',
        // AUTOFILL
        'autofill:!shadow-brutal autofill:focus:!shadow-none',
    ],
    defaultVariants: {
        intent: 'solid',
        size: 'md',
        isGrouped: false,
    },
    variants: {
        intent: {
            solid: 'action-solid',
            secondary: 'action-secondary selection:bg-secondary-selected',
            primary: 'action-primary selection:bg-primary-selected',
            completed: 'action-completed selection:bg-completed-selected',
            pending: 'action-pending selection:bg-pending-selected',
        },
        size: {
            xs: 'h-6 px-1.5 text-sm',
            sm: 'h-8 px-2',
            md: 'h-10 px-2',
            lg: 'h-12 px-2.5 text-lg',
        },
        isGrouped: {
            true: [
                'relative',
                'not-first:rounded-s-none not-first:border-s-1 not-last:rounded-e-none not-last:border-e-1',
                'group-not-first:rounded-t-none group-not-first:border-t-1 group-not-last:rounded-b-none group-not-last:border-b-1',
            ],
            pinInput: [
                'relative',
                'not-first:rounded-s-none not-first:border-s-1 not-nth-last-2:rounded-e-none not-nth-last-2:border-e-1',
                'group-not-first:rounded-t-none group-not-first:border-t-1 group-not-last:rounded-b-none group-not-last:border-b-1',
            ],
            false: undefined,
        },
    },
})
