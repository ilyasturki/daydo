import type { VariantProps } from 'tailwind-variants'

import { tv } from '~/utils/tailwind'

export type DialogVariantProps = VariantProps<typeof dialogVariants>

export const dialogVariants = tv({
    slots: {
        overlay: [
            'fixed inset-0',
            'motion-duration-200 data-[state=closed]:motion-opacity-out-0 data-[state=open]:motion-opacity-in-0 bg-gray-950/10 dark:bg-gray-950/80',
        ],
        content: [
            'fixed',
            'flex flex-col gap-5',
            'px-3 py-5',
            'bg-background',
            'shadow-brutal shadow-foreground focus:outline-none',
            'border-foreground rounded border-2',
            'motion-duration-200',
        ],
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
                    'left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2',
                    'max-h-[85vh] w-[90vw] max-w-[450px]',
                ],
            },
            top: {
                content: [
                    'border-b-1',
                    'max-h-2/3 min-h-1/3 inset-x-0 left-0 top-0 h-fit w-full',
                    'data-[state=closed]:-motion-translate-y-out-100 data-[state=open]:-motion-translate-y-in-100',
                ],
            },
            bottom: {
                content: [
                    'border-t-1',
                    'max-h-2/3 min-h-1/3 inset-x-0 bottom-0 left-0 h-fit w-full',
                    'data-[state=closed]:motion-translate-y-out-100 data-[state=open]:motion-translate-y-in-100',
                ],
            },
            right: {
                content: [
                    'border-l-1',
                    'inset-y-0 right-0 top-0 h-full w-4/5 sm:max-w-sm',
                    'data-[state=closed]:motion-translate-x-out-100 data-[state=open]:motion-translate-x-in-100',
                ],
            },
            left: {
                content: [
                    'border-r-1',
                    'inset-y-0 left-0 top-0 h-full w-4/5 sm:max-w-sm',
                    'data-[state=closed]:-motion-translate-x-out-100 data-[state=open]:-motion-translate-x-in-100',
                ],
            },
            full: {
                content: 'top-0 h-full w-full',
            },
        },
    },
})
