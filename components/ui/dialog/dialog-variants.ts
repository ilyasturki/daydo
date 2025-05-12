import { cva, type VariantProps } from 'class-variance-authority'

export type DialogVariantProps = VariantProps<typeof dialogVariants>
export const dialogVariants = cva(
    [
        'fixed z-50',
        'flex flex-col gap-5',
        'p-5',
        'bg-primary-100 shadow-sm focus:outline-none dark:bg-primary-900',
        'border-primary-400 dark:border-primary-700',
        'motion-duration-200',
    ],
    {
        defaultVariants: {
            position: 'center',
        },
        variants: {
            position: {
                center: [
                    'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
                    'max-h-[85vh] w-[90vw] max-w-[450px]',
                ],
                top: [
                    'border-b-1',
                    'inset-x-0 top-0 left-0 h-1/3 w-full',
                    'data-[state=closed]:-motion-translate-y-out-100 data-[state=open]:-motion-translate-y-in-100',
                ],
                bottom: [
                    'border-t-1',
                    'inset-x-0 bottom-0 left-0 h-1/3 w-full',
                    'data-[state=closed]:motion-translate-y-out-100 data-[state=open]:motion-translate-y-in-100',
                ],
                right: [
                    'border-l-1',
                    'inset-y-0 top-0 right-0 h-full w-4/5 sm:max-w-sm',
                    'data-[state=closed]:motion-translate-x-out-100 data-[state=open]:motion-translate-x-in-100',
                ],
                left: [
                    'border-r-1',
                    'inset-y-0 top-0 left-0 h-full w-4/5 sm:max-w-sm',
                    'data-[state=closed]:-motion-translate-x-out-100 data-[state=open]:-motion-translate-x-in-100',
                ],
                full: 'top-0 h-full w-full',
            },
        },
    },
)
