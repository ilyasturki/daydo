import { cva, type VariantProps } from 'class-variance-authority'

export const buttonVariants = cva(
    'cursor-pointer inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50',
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
                icon: 'size-10',
                'icon-small': 'size-6 text-xs',

                default: 'h-10 max-h-10 min-h-10 gap-2 px-5',
                small: 'h-6 max-h-6 min-h-6 gap-0.5 px-1.5 text-xs',
            },
            variant: {
                ghost: 'font-normal hover:bg-gray-200 aria-selected:bg-gray-200',
                'ghost-blue': 'text-blue-700 hover:bg-blue-200',
                'ghost-green': 'text-green-700 hover:bg-green-200',
                'ghost-orange': 'text-orange-700 hover:bg-orange-200',
                'ghost-purple': 'text-purple-700 hover:bg-purple-200',

                primary: 'bg-gray-800 text-gray-100 hover:bg-gray-700',
                secondary:
                    'border-2 border-gray-900 bg-gray-50 text-gray-900 hover:bg-gray-100',

                gray: 'bg-gray-100 text-gray-700 hover:bg-gray-200',
                green: 'bg-green-100 text-green-700 hover:bg-green-200',
                lime: 'bg-lime-100 text-lime-700 hover:bg-lime-200',
                orange: 'bg-orange-100 text-orange-700 hover:bg-orange-200',
                red: 'bg-red-100 text-red-700 hover:bg-red-200',
                teal: 'bg-teal-100 text-teal-700 hover:bg-teal-200',
                yellow: 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200',

                none: '',
            },
        },
    },
)

export interface ButtonVariantProps
    extends VariantProps<typeof buttonVariants> {}
