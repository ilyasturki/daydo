import { tv } from 'tailwind-variants'

export const alertDialogVariants = tv({
    slots: {
        overlay: [
            'fixed inset-0 z-30',

            'bg-gray-950/60 dark:bg-gray-950/80',

            'motion-duration-200 data-[state=closed]:motion-opacity-out-0 data-[state=open]:motion-opacity-in-0',
        ],
        content: [
            'fixed z-50',
            'flex flex-col gap-5',
            'p-5',
            'bg-gray-100 shadow-sm focus:outline-none dark:bg-gray-900',
            'border-gray-400 dark:border-gray-700',
            'motion-duration-200',

            // center
            'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
            'max-h-[85vh] w-[90vw] max-w-[450px]',
            'rounded-sm',
        ],
        header: 'flex flex-col gap-y-2 text-center sm:text-left',
        footer: 'flex flex-col-reverse sm:flex-row sm:justify-end sm:gap-x-2',
    },
})
