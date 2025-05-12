import { cva, type VariantProps } from 'class-variance-authority'

export type InputVariantProps = VariantProps<typeof inputVariants>
export const inputVariants = cva(
    'flex w-full transition-colors select-none focus-visible:outline-none disabled:cursor-not-allowed',
    {
        defaultVariants: {
            intent: 'primary',
            size: 'md',
            isGrouped: false,
        },
        variants: {
            intent: {
                // autofill https://github.com/tailwindlabs/tailwindcss/discussions/8679
                none: undefined,
                primary: [
                    'border-b-2 font-light',

                    // LIGHT MODE
                    'border-b-primary-500 bg-white text-primary-950 placeholder:text-primary-950/40 hover:bg-primary-50 focus:border-b-primary-800',

                    // DARK MODE
                    'dark:border-b-primary-300 dark:bg-primary-800 dark:text-primary-50 dark:placeholder:text-primary-500',

                    // INVALID
                    'aria-invalid:border-b-red-700 aria-invalid:text-red-700 aria-invalid:placeholder:text-red-700/40 aria-invalid:focus:border-b-red-600',
                    // READ-ONLY
                    'read-only:text-primary-400',
                    'dark:read-only:text-primary-500',
                    // DISABLED
                    'disabled:bg-primary-200 disabled:text-primary-500',
                    'dark:disabled:bg-primary-600 dark:disabled:text-primary-400',
                ],
            },
            size: {
                xs: 'h-6 px-4 text-xs',
                sm: 'h-7 px-4 text-sm',
                md: 'h-8.5 px-4 text-base',
                lg: 'h-10 px-4 text-lg',
                xl: 'h-12 px-4 text-xl',

                'squared-md': 'size-10 text-center',
            },
            isGrouped: {
                true: 'not-first:border-l-1 not-first:border-l-primary-700/40',
            },
        },
    },
)
