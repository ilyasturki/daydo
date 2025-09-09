import type { VariantProps } from 'tailwind-variants'

import { tv } from '~/utils/tailwind'

export type ButtonVariantProps = VariantProps<typeof buttonVariants>

export const buttonVariants = tv({
    slots: {
        outer: [
            'inline-flex rounded-sm focus-visible:outline-none',
            'disabled:pointer-events-none disabled:opacity-70',
            // 'ring-1 ring-red-600', // Uncomment for debugging
        ],
        inner: [
            'flex items-center justify-center',
            'whitespace-nowrap select-none',

            'transition duration-50',
            'h-full w-full',

            'rounded-sm font-semibold',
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
                inner: [
                    'btn btn-solid',
                    // ACTIVE
                    'active:translate-[3px] active:shadow-none',
                ],
                outer: [
                    // FOCUS VISIBLE
                    'focus-visible:[&>span]:-translate-[3px] focus-visible:[&>span]:shadow-brutal-lg',
                ],
            },

            primary: {
                inner: [
                    'border-2 shadow-brutal',
                    'border-primary-border bg-primary-background text-primary-text shadow-primary-shadow hover:bg-primary-hover',
                    // ACTIVE
                    'active:translate-[3px] active:shadow-none active:brightness-85',
                ],
                outer: [
                    // FOCUS VISIBLE
                    'focus-visible:[&>span]:-translate-[3px] focus-visible:[&>span]:shadow-brutal-lg',
                ],
            },

            secondary: {
                inner: [
                    'btn btn-secondary',
                    // ACTIVE
                    'active:translate-[3px] active:shadow-none',
                ],
                outer: [
                    // FOCUS VISIBLE
                    'focus-visible:[&>span]:-translate-[3px] focus-visible:[&>span]:shadow-brutal-lg',
                ],
            },

            completed: {
                inner: [
                    'btn btn-completed',
                    // ACTIVE
                    'active:translate-[3px] active:shadow-none',
                ],
                outer: [
                    // FOCUS VISIBLE
                    'focus-visible:[&>span]:-translate-[3px] focus-visible:[&>span]:shadow-brutal-lg',
                ],
            },

            pending: {
                inner: [
                    'btn btn-pending',
                    // ACTIVE
                    'active:translate-[3px] active:shadow-none',
                ],
                outer: [
                    // FOCUS VISIBLE
                    'focus-visible:[&>span]:-translate-[3px] focus-visible:[&>span]:shadow-brutal-lg',
                ],
            },

            destructive: {
                inner: [
                    'btn btn-destructive',
                    // ACTIVE
                    'active:translate-[3px] active:shadow-none',
                ],
                outer: [
                    // FOCUS VISIBLE
                    'focus-visible:[&>span]:-translate-[3px] focus-visible:[&>span]:shadow-brutal-lg',
                ],
            },

            link: {
                inner: [
                    'px-0 hover:underline focus-visible:px-2 focus-visible:outline-1',

                    'text-gray-900 focus-visible:outline-gray-500',

                    'dark:text-gray-200 dark:hover:text-white dark:focus-visible:text-gray-50',
                ],
                outer: 'focus-visible:[&>span]:ring-2 focus-visible:[&>span]:ring-offset-3',
            },

            lighted: {
                inner: [
                    'text-gray-400 hover:text-gray-950',
                    'dark:text-gray-500 dark:hover:text-gray-50',

                    'focus-visible:underline focus-visible:outline-none',
                    'focus-visible:text-gray-950',
                    'dark:focus-visible:text-gray-50',
                ],
                outer: 'focus-visible:[&>span]:ring-2 focus-visible:[&>span]:ring-offset-3',
            },

            ghost: {
                inner: ['hover:bg-gray-200', 'dark:hover:bg-gray-700'],
                outer: 'focus-visible:[&>span]:ring-2 focus-visible:[&>span]:ring-offset-3',
            },

            github: {
                inner: [
                    'border-2 shadow-brutal',
                    'border-github-border bg-github-background text-github-text shadow-github-shadow hover:bg-github-hover',
                    // ACTIVE
                    'active:translate-[3px] active:shadow-none',
                ],
                outer: [
                    // FOCUS VISIBLE
                    'focus-visible:[&>span]:-translate-[3px] focus-visible:[&>span]:shadow-brutal-lg',
                ],
            },

            google: {
                inner: [
                    'border-2 shadow-brutal',
                    'border-google-border bg-google-background text-google-text shadow-google-shadow hover:bg-google-hover',
                    // ACTIVE
                    'active:translate-[3px] active:shadow-none',
                ],
                outer: [
                    // FOCUS VISIBLE
                    'focus-visible:[&>span]:-translate-[3px] focus-visible:[&>span]:shadow-brutal-lg',
                ],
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
