import { cva, type VariantProps } from 'class-variance-authority'

export const inputVariants = cva(
    'focus:ring-ring w-full border-1 transition-all focus:relative focus:z-10 focus:ring-2 focus:outline-none',
    {
        defaultVariants: {
            size: 'medium',
            variant: 'default',
            type: 'default',
        },
        variants: {
            size: {
                medium: 'h-8 px-2',
                squared: 'h-10 w-10 text-center',
            },
            variant: {
                default:
                    'border-gray-300 bg-gray-200 placeholder:text-gray-400 dark:border-gray-700 dark:bg-gray-800 dark:placeholder:text-gray-500',
            },
            type: {
                default: 'rounded-xs placeholder:italic',
                pin: 'border-l-0 first:rounded-l first:border-l-1 focus:z-10 nth-last-2:rounded-r',
            },
        },
    },
)

export type InputVariantProps = VariantProps<typeof inputVariants>
