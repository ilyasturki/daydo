import { cva, type VariantProps } from 'class-variance-authority'

export const inputVariants = cva(
    'flex w-full border focus-visible:ring-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50',
    {
        defaultVariants: {
            size: 'medium',
            variant: 'default',
            type: 'default',
        },
        variants: {
            size: {
                medium: 'h-10 px-2',
                squared: 'h-10 w-10 text-center',
            },
            variant: {
                default:
                    'border-gray-300 placeholder:text-gray-400 focus:ring-gray-800 dark:border-gray-700 dark:placeholder:text-gray-500 dark:focus:ring-gray-100',
            },
            type: {
                default: 'rounded-xs placeholder:italic',
                pin: 'border-l-0 first:rounded-l first:border-l-1 focus:z-10 nth-last-2:rounded-r',
            },
        },
    },
)

export type InputVariantProps = VariantProps<typeof inputVariants>
