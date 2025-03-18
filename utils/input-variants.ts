import { cva, type VariantProps } from 'class-variance-authority'

export const inputVariants = cva(
    'flex w-full border-2 font-semibold shadow-brutal transition-all autofill:!shadow-brutal focus:not-read-only:shadow-brutal-md autofill:focus:!shadow-brutal-md focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50',
    {
        defaultVariants: {
            size: 'md',
            variant: 'default',
            type: 'default',
        },
        variants: {
            size: {
                xs: 'h-6 px-1.5 text-xs',
                sm: 'h-8 px-2',
                md: 'h-10 px-2',
                lg: 'h-12 px-2.5',

                'squared-md': 'size-10 text-center',
            },
            variant: {
                // autofill https://github.com/tailwindlabs/tailwindcss/discussions/8679
                default:
                    'border-gray-800 bg-gray-100 read-only:border-gray-500 read-only:bg-gray-300 read-only:text-gray-600 read-only:shadow-gray-600 focus:not-read-only:border-teal-700 focus:not-read-only:bg-gray-50 aria-invalid:border-red-700 aria-invalid:shadow-red-900 aria-invalid:focus:border-red-600',
            },
            type: {
                default: 'rounded',
                pin: 'not-first:border-l-0 first:rounded-l nth-last-2:rounded-r',
            },
        },
    },
)

export type InputVariantProps = VariantProps<typeof inputVariants>
