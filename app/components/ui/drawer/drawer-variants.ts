import type { VariantProps } from 'tailwind-variants'

import { tv } from '~/utils/tailwind'

export type DrawerVariantProps = VariantProps<typeof drawerVariants>

export const drawerVariants = tv({
    slots: {
        overlay: [
            'fixed inset-0 z-30',
            'bg-gray-950/10 dark:bg-gray-950/80',
            'motion-duration-200 data-[state=closed]:motion-opacity-out-0 data-[state=open]:motion-opacity-in-0',
        ],
        content: [
            'fixed inset-x-0 bottom-0 z-40',
            'flex flex-col items-center',
            'h-auto min-h-96 w-full',
            'border-t-2 border-muted-foreground/70 bg-background',
        ],
        body: 'flex w-full flex-col gap-5',
        handle: 'mt-4 min-h-2 min-w-30 rounded-none bg-muted-foreground',
        header: 'space-y-1',
        title: 'text-lg font-semibold',
        description: 'text-sm font-semibold text-foreground/70',
    },
})
