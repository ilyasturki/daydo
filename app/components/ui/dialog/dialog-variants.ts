import type { VariantProps } from 'tailwind-variants'

import { tv } from '~/utils/tailwind'

export type DialogVariantProps = VariantProps<typeof dialogVariants>

export const dialogVariants = tv({
    slots: {
        overlay: [
            'fixed inset-0',
            'bg-gray-950/10 motion-duration-200 data-[state=closed]:motion-opacity-out-0 data-[state=open]:motion-opacity-in-0 dark:bg-gray-950/80',
        ],
        content: [
            'fixed',
            'flex justify-center',
            'bg-background',
            'focus:outline-none',
            'border-foreground/20',
            'motion-duration-200',
        ],
        innerContent: ['flex flex-col gap-5', 'w-full', 'px-3 py-5'],
    },
    defaultVariants: {
        position: 'center',
    },
    variants: {
        type: {
            dialog: {
                overlay: 'z-overlay',
                content: 'z-modal',
            },
            alert: {
                overlay: 'z-alert',
                content: 'z-alert',
            },
        },
        position: {
            center: {
                content: [
                    'rounded border-2 border-gray-800 dark:border-gray-400',
                    'shadow-brutal shadow-gray-800 dark:shadow-gray-300',
                    'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
                    'max-h-[85vh] w-[90vw] max-w-[450px]',
                ],
            },
            top: {
                content: [
                    'border-b-1',
                    'inset-x-0 top-0 left-0 h-fit max-h-2/3 min-h-1/3 w-full',
                    'data-[state=closed]:-motion-translate-y-out-100 data-[state=open]:-motion-translate-y-in-100',
                ],
            },
            bottom: {
                content: [
                    'border-t-1',
                    'inset-x-0 bottom-0 left-0 h-fit max-h-2/3 min-h-1/3 w-full',
                    'data-[state=closed]:motion-translate-y-out-100 data-[state=open]:motion-translate-y-in-100',
                ],
            },
            right: {
                content: [
                    'border-l-1',
                    'inset-y-0 top-0 right-0 h-full w-4/5 sm:max-w-sm',
                    'data-[state=closed]:motion-translate-x-out-100 data-[state=open]:motion-translate-x-in-100',
                ],
            },
            left: {
                content: [
                    'border-r-1',
                    'inset-y-0 top-0 left-0 h-full w-4/5 sm:max-w-sm',
                    'data-[state=closed]:-motion-translate-x-out-100 data-[state=open]:-motion-translate-x-in-100',
                ],
            },
            full: {
                content: 'top-0 h-full w-full',
            },
        },
    },
})
