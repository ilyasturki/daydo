import { cva, type VariantProps } from 'class-variance-authority'

export const inputVariants = cva(
    'flex w-full border-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50',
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
                    'bg-gray-100 font-semibold shadow-brutal placeholder:text-gray-400 focus:border-sky-400 focus:shadow-sky-400',
            },
            type: {
                default: 'rounded',
                pin: 'border-l-0 first:rounded-l first:border-l-1 focus:z-10 nth-last-2:rounded-r',
            },
        },
    },
)

export type InputVariantProps = VariantProps<typeof inputVariants>
