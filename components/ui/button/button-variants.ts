import { cva, type VariantProps } from 'class-variance-authority'

export type ButtonVariantProps = VariantProps<typeof buttonVariants>

export const buttonVariants = cva(
    [
        'inline-flex items-center justify-center',
        'font-normal whitespace-nowrap',
        'transition-colors',
        'disabled:pointer-events-none',
        'focus-visible:border-none focus-visible:outline-2',
        // "[&_svg:not([class*='size-'])]:size-8.5",
    ],
    {
        defaultVariants: {
            intent: 'solid',
            size: 'lg',
            isSquared: false,
        },
        variants: {
            intent: {
                none: undefined,

                solid: [
                    'bg-primary-800 text-primary-50 [&:hover,&[data-highlighted]]:bg-primary-600',
                    'dark:bg-primary-50 dark:text-primary-900 dark:[&:hover,&[data-highlighted]]:bg-primary-300',

                    'focus-visible:outline-offset-2',
                    'focus-visible:outline-primary-800',
                    'dark:focus-visible:outline-primary-100',
                ],

                accent: [
                    'border-1',
                    'border-accent-950/40 bg-accent-200 text-accent-950 [&:hover,&[data-highlighted]]:bg-accent-100',
                    'dark:border-accent-100/40 dark:bg-accent-900 dark:text-accent-100 dark:[&:hover,&[data-highlighted]]:bg-accent-700',

                    'focus-visible:outline-accent-950',
                    'dark:focus-visible:outline-accent-200',
                ],

                soft: [
                    'border-1',
                    'border-primary-950/40 bg-primary-200 text-primary-950 [&:hover,&[data-highlighted]]:bg-primary-100',
                    'dark:border-primary-100/40 dark:bg-primary-700 dark:text-primary-50 dark:[&:hover,&[data-highlighted]]:bg-primary-500',

                    'focus-visible:outline-primary-700',
                    'dark:focus-visible:outline-primary-100',
                ],

                outline: [
                    'border-1',
                    'border-primary-300 text-primary-900 [&:hover,&[data-highlighted]]:bg-primary-900/5',
                    'dark:border-primary-700 dark:text-primary-100 dark:[&:hover,&[data-highlighted]]:bg-primary-50/10',

                    'focus-visible:outline-primary-600',
                    'dark:focus-visible:outline-primary-100',
                ],

                ghost: [
                    'text-primary-900 [&:hover,&[data-highlighted]]:bg-primary-200',
                    'dark:text-primary-100 dark:[&:hover,&[data-highlighted]]:bg-primary-50/10',

                    'focus-visible:outline-primary-600',
                    'dark:focus-visible:outline-primary-100',
                ],

                destructive: [
                    'border-1',
                    'border-red-950/40 bg-red-200 text-red-950 [&:hover,&[data-highlighted]]:bg-red-100',
                    'dark:border-red-100/40 dark:bg-red-900 dark:text-white dark:[&:hover,&[data-highlighted]]:bg-red-700',

                    'focus-visible:outline-red-950',
                    'dark:focus-visible:outline-red-100',
                ],

                link: [
                    'hover:underline',
                    'text-primary-700 hover:text-primary-950',
                    'dark:text-primary-200 dark:hover:text-white',

                    'focus-visible:outline-primary-500',
                    'dark:focus-visible:outline-primary-100',
                ],

                lighted: [
                    'text-primary-400 hover:text-primary-950',
                    'dark:text-primary-500 dark:hover:text-primary-50',

                    'focus-visible:text-primary-950',
                    'dark:focus-visible:text-primary-50',
                ],
            },
            size: {
                none: undefined,
                xs: 'h-fixed-6 gap-0.5 px-1.5 text-xs',
                sm: 'h-fixed-7 gap-1 px-1.5 text-sm',
                md: 'h-fixed-8.5 gap-1 px-2 text-base',
                lg: 'h-fixed-10 gap-1 px-3 text-lg',
                xl: 'h-fixed-12 gap-1 px-3 text-xl',
            },
            isSquared: {
                true: 'aspect-square p-0',
                false: undefined,
            },
        },
    },
)
