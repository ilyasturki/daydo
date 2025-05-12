import { cva, type VariantProps } from 'class-variance-authority'

export type SeparatorVariantProps = VariantProps<typeof separatorVariants>
export const separatorVariants = cva(
    [
        'relative shrink-0',
        'data-[orientation=horizontal]:my-2 data-[orientation=horizontal]:h-[1px] data-[orientation=vertical]:mx-2 data-[orientation=vertical]:w-[1px]',
    ],
    {
        defaultVariants: {
            size: 'full',
            color: 'default',
        },
        variants: {
            color: {
                none: undefined,
                default: 'bg-primary-400 dark:bg-primary-500',
            },
            size: {
                partial: [
                    'data-[orientation=horizontal]:w-4/5 data-[orientation=vertical]:h-4/5',
                    'sm:data-[orientation=horizontal]:w-3/5 sm:data-[orientation=vertical]:h-3/5',
                    'lg:data-[orientation=horizontal]:w-2/5 lg:data-[orientation=vertical]:h-2/5',
                ],
                full: 'data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full',
            },
        },
    },
)

export type LabelSeparatorVariantProps = VariantProps<
    typeof labelSeparatorVariants
>
export const labelSeparatorVariants = cva(
    [
        'flex flex-shrink-0 items-center justify-center',
        'absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2',
        'bg-primary-100 dark:bg-primary-900',
    ],
    {
        defaultVariants: {
            orientation: 'horizontal',
        },
        variants: {
            orientation: {
                vertical: 'w-[1px] px-1 py-2',
                horizontal: 'h-[1px] px-2 py-1',
            },
        },
    },
)
