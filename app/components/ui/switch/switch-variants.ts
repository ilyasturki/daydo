import type { VariantProps } from 'tailwind-variants'

import { tv } from '~/utils/tailwind'

export type SwitchVariants = VariantProps<typeof switchVariants>

export const switchVariants = tv({
    slots: {
        root: ['flex', 'transition-all'],
        thumb: ['transition-all', 'data-[state=checked]:translate-x-5'],
    },
    defaultVariants: {
        intent: 'default',
        size: 'md',
    },
    variants: {
        intent: {
            default: {
                root: [
                    'bg-gray-300 data-[state=checked]:bg-gray-800',
                    'dark:bg-gray-700 data-[state=checked]:dark:bg-gray-200',
                ],
                thumb: [
                    'bg-white data-[state=checked]:bg-white',
                    'dark:bg-gray-200 data-[state=checked]:dark:bg-gray-900',
                ],
            },
        },
        size: {
            md: {
                root: 'h-5 w-10 p-[3px]',
                thumb: 'w-3.5',
            },
        },
    },
})
