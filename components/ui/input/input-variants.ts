import { cva, type VariantProps } from 'class-variance-authority'

export type InputVariantProps = VariantProps<typeof inputVariants>
export const inputVariants = cva(
    'flex w-full font-semibold transition-colors select-none focus-visible:outline-none disabled:cursor-not-allowed',
    {
        defaultVariants: {
            intent: 'primary',
            size: 'md',
            type: 'default',
            disabledContrast: false,
        },
        variants: {
            intent: {
                // autofill https://github.com/tailwindlabs/tailwindcss/discussions/8679
                primary: [
                    'border-2 focus:border-2',
                    'shadow-brutal autofill:!shadow-brutal focus:not-read-only:shadow-brutal-md autofill:focus:!shadow-brutal-md',

                    // LIGHT MODE
                    'border-gray-800 bg-gray-100 text-gray-800 read-only:not-disabled:border-gray-500 read-only:not-disabled:bg-gray-300 read-only:not-disabled:text-gray-600 read-only:not-disabled:shadow-gray-600 focus:not-read-only:border-teal-700 not-dark:focus:not-read-only:bg-gray-50',

                    // DARK MODE
                    'dark:border-gray-400 dark:bg-gray-600 dark:text-gray-100 dark:shadow-gray-300 dark:read-only:border-gray-600 dark:read-only:bg-gray-800 dark:focus:not-read-only:border-gray-200 dark:focus:not-read-only:shadow-gray-400',

                    'aria-invalid:border-red-700 aria-invalid:shadow-red-900 aria-invalid:focus:border-red-600 dark:aria-invalid:border-red-300 dark:aria-invalid:shadow-red-200 dark:aria-invalid:focus:border-red-200 dark:aria-invalid:focus:shadow-red-100',
                ],
            },
            size: {
                xs: 'h-6 px-1.5 text-xs',
                sm: 'h-8 px-2',
                md: 'h-10 px-2',
                lg: 'h-12 px-2.5',

                'squared-md': 'size-10 text-center',
            },
            type: {
                default: 'rounded',
                pin: 'not-first:border-l-0 first:rounded-l nth-last-2:rounded-r',
            },
            disabledContrast: {
                true: [
                    'disabled:border-gray-400 disabled:bg-gray-200 disabled:text-gray-400 disabled:shadow-gray-400',

                    'dark:disabled:border-gray-600 dark:disabled:bg-gray-900 dark:disabled:text-gray-500 dark:disabled:shadow-gray-600',
                ],
                false: null,
            },
        },
    },
)
