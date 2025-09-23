import type { VariantProps } from 'tailwind-variants'

import { tv } from '~/utils/tailwind'

export type ButtonVariantProps = VariantProps<typeof buttonVariants>

export const buttonVariants = tv({
    slots: {
        outer: [
            'inline-flex rounded-sm focus-visible:outline-none',
            'disabled:pointer-events-none disabled:contrast-80',

            'focus-visible:[&>span]:-translate-[3px] focus-visible:[&>span]:shadow-brutal-lg',
            // 'ring-1 ring-red-600', // Uncomment for debugging
        ],
        inner: [
            'flex items-center justify-center',
            'whitespace-nowrap select-none',

            'transition duration-50',
            'h-full w-full',

            'rounded-sm font-semibold',

            'border-2 shadow-brutal',
            'active:translate-[3px] active:shadow-none',
        ],
    },
    defaultVariants: {
        intent: 'solid',
        size: 'md',
        isSquared: false,
        isGrouped: false,
    },
    variants: {
        intent: {
            unset: undefined,

            solid: {
                inner: 'action-solid',
            },
            primary: {
                inner: 'border-primary-border bg-primary-background text-primary-text shadow-primary-shadow hover:bg-primary-hover',
            },

            secondary: {
                inner: 'action-secondary',
            },

            completed: {
                inner: 'action-completed',
            },

            pending: {
                inner: 'action-pending',
            },

            destructive: {
                inner: 'action-destructive',
            },

            ghost: {
                inner: '!border-0 shadow-none hover:bg-solid-selected/10 active:translate-none active:bg-solid-selected/5',
                outer: 'focus-visible:[&>span]:ring-2 focus-visible:[&>span]:ring-offset-3',
            },

            github: {
                inner: 'border-github-border bg-github-background text-github-text shadow-github-shadow hover:bg-github-hover',
            },

            google: {
                inner: 'border-google-border bg-google-background text-google-text shadow-google-shadow hover:bg-google-hover',
            },
        },
        size: {
            xs: { outer: 'fixed-h-6', inner: 'gap-0.5 px-1.5 text-xs' },
            sm: { outer: 'fixed-h-8', inner: 'gap-1 px-1.5 text-sm' },
            md: { outer: 'fixed-h-10', inner: 'gap-1 px-2 text-base' },
            lg: { outer: 'fixed-h-12', inner: 'gap-1 px-3 text-lg' },
        },
        isGrouped: {
            true: {
                outer: [
                    'relative',
                    // OUTER rounded for clickable area
                    'not-first:rounded-s-none not-last:rounded-e-none',
                    'not-first:rounded-s-none not-last:rounded-e-none',
                    // INNER
                    'not-first:*:rounded-s-none not-first:*:border-s-1 not-last:*:rounded-e-none not-last:*:border-e-1',
                    'group-not-first:*:rounded-t-none group-not-first:*:border-t-1 group-not-last:*:rounded-b-none group-not-last:*:border-b-1',
                ],
            },
            vertical: {
                outer: [
                    'relative',
                    // OUTER rounded for clickable area
                    'not-first:rounded-t-none not-last:rounded-b-none',
                    'not-first:rounded-t-none not-last:rounded-b-none',
                    // INNER
                    'not-first:*:rounded-t-none not-first:*:border-t-1 not-last:*:rounded-b-none not-last:*:border-b-1',
                    'group-not-first:*:rounded-s-none group-not-first:*:border-s-1 group-not-last:*:rounded-e-none group-not-last:*:border-e-1',
                ],
            },
            false: undefined,
        },
        isSquared: {
            true: { outer: 'aspect-square', inner: 'p-0' },
            false: undefined,
        },
    },
})
