import { cva, type VariantProps } from 'class-variance-authority'

export const buttonVariants = cva(
    'inline-flex cursor-pointer items-center justify-center gap-1 font-semibold whitespace-nowrap transition-all disabled:pointer-events-none',
    {
        defaultVariants: {
            form: 'rounded',
            size: 'md',
            variant: 'primary',
        },
        variants: {
            form: {
                rounded: 'rounded',
            },
            size: {
                'icon-xs': 'size-6 max-h-6 min-h-6 max-w-6 min-w-6 text-xs',
                'icon-sm': 'size-8 max-h-8 min-h-8 max-w-8 min-w-8',
                'icon-md': 'size-10 max-h-10 min-h-10 max-w-10 min-w-10',
                'icon-lg':
                    'size-12 max-h-12 min-h-12 max-w-12 min-w-12 text-lg',

                xs: 'h-6 max-h-6 min-h-6 gap-0.5 px-1.5 text-xs',
                sm: 'h-8 max-h-8 min-h-8 gap-2 px-5',
                md: 'h-10 max-h-10 min-h-10 gap-2 px-5',
                lg: 'h-12 max-h-12 min-h-12 gap-2 px-6 text-lg',
            },
            variant: {
                primary:
                    'border-2 border-gray-800 bg-gray-50 text-gray-900 shadow-brutal hover:bg-gray-100 focus-visible:border-teal-700 focus-visible:text-teal-800 focus-visible:shadow-brutal-md focus-visible:outline-none active:translate-[3px] active:shadow-none disabled:bg-gray-200 disabled:text-gray-500',

                link: 'px-0 font-normal text-gray-900 hover:underline focus-visible:px-2 focus-visible:outline-1 focus-visible:outline-gray-500',
            },
        },
    },
)

export type ButtonVariantProps = VariantProps<typeof buttonVariants>
