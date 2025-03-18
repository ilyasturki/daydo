import { cva, type VariantProps } from 'class-variance-authority'

export const buttonVariants = cva(
    'inline-flex cursor-pointer items-center justify-center gap-1 rounded font-semibold whitespace-nowrap transition-all disabled:pointer-events-none',
    {
        defaultVariants: {
            intent: 'primary',
            size: 'md',
            isSquared: false,
        },
        variants: {
            intent: {
                primary:
                    'border-2 border-gray-800 bg-gray-50 text-gray-900 shadow-brutal hover:bg-gray-100 focus-visible:border-teal-700 focus-visible:text-teal-800 focus-visible:shadow-brutal-md focus-visible:outline-none active:translate-[3px] active:shadow-none disabled:bg-gray-200 disabled:text-gray-500',

                link: 'px-0 font-normal text-gray-900 hover:underline focus-visible:px-2 focus-visible:outline-1 focus-visible:outline-gray-500',
            },
            size: {
                'icon-xs': 'size-6 max-h-6 min-h-6 max-w-6 min-w-6 text-xs',
                'icon-sm': 'size-8 max-h-8 min-h-8 max-w-8 min-w-8',
                'icon-md': 'size-10 max-h-10 min-h-10 max-w-10 min-w-10',
                'icon-lg':
                    'size-12 max-h-12 min-h-12 max-w-12 min-w-12 text-lg',

                xs: 'h-6 max-h-6 min-h-6 text-xs',
                sm: 'h-8 max-h-8 min-h-8',
                md: 'h-10 max-h-10 min-h-10',
                lg: 'h-12 max-h-12 min-h-12 text-lg',
            },
            isSquared: {
                true: null,
                false: 'gap-0 p-0',
            },
        },
        compoundVariants: [
            {
                size: 'xs',
                isSquared: true,
                class: 'w-6 max-w-6 min-w-6',
            },
            {
                size: 'sm',
                isSquared: true,
                class: 'w-8 max-w-8 min-w-8',
            },
            {
                size: 'md',
                isSquared: true,
                class: 'w-10 max-w-10 min-w-10',
            },
            {
                size: 'lg',
                isSquared: true,
                class: 'w-12 max-w-12 min-w-12',
            },
            {
                size: 'xs',
                isSquared: false,
                class: 'gap-0.5 px-1.5',
            },
            {
                size: 'sm',
                isSquared: false,
                class: 'gap-2 px-5',
            },
            {
                size: 'md',
                isSquared: false,
                class: 'gap-2 px-5',
            },
            {
                size: 'lg',
                isSquared: false,
                class: 'gap-2 px-6',
            },
        ],
    },
)

export type ButtonVariantProps = VariantProps<typeof buttonVariants>
