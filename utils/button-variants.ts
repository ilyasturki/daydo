import { cva, type VariantProps } from 'class-variance-authority'

export const buttonVariants = cva(
    'inline-flex cursor-pointer items-center justify-center font-semibold transition-all focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50',
    {
        defaultVariants: {
            form: 'default',
            size: 'default',
            variant: 'primary',
        },
        variants: {
            form: {
                default: 'rounded',
                pill: 'rounded-full',
            },
            size: {
                icon: 'size-9',
                'icon-small': 'size-6 text-xs',

                default: 'h-9 max-h-9 min-h-9 gap-2 px-5',
                small: 'h-6 max-h-6 min-h-6 gap-0.5 px-1.5 text-xs',
            },
            variant: {
                primary:
                    'border-2 bg-gray-50 text-gray-900 shadow-brutal hover:bg-gray-100 focus:border-teal-700 focus:text-teal-800 focus:shadow-brutal-md active:translate-[3px] active:shadow-none',
                // primary: 'bg-gray-800 text-gray-100 hover:bg-gray-700',
                secondary:
                    'border-2 border-gray-900 bg-gray-50 text-gray-900 hover:bg-gray-100 dark:border-gray-300 dark:bg-gray-900 dark:text-gray-100 dark:hover:bg-gray-800',
            },
        },
    },
)

export type ButtonVariantProps = VariantProps<typeof buttonVariants>
