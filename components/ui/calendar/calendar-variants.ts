export const calendarVariants = tv({
    slots: {
        root: [
            'flex w-full flex-col gap-5',
            'rounded border-2 bg-white p-2 dark:bg-gray-800',
        ],
        header: 'flex items-center justify-between gap-3',
        headGridRow: 'grid grid-cols-7',
        bodyGridRow: ['flex'],
        cell: ['w-full'],
        item: [
            'inline-flex items-center justify-center',
            'whitespace-nowrap select-none',
            'disabled:pointer-events-none',

            // grouped
            'relative',
            'not-first:rounded-s-none not-first:border-s-1 not-last:rounded-e-none not-last:border-e-1',
            'group-not-first:rounded-t-none group-not-first:border-t-1 group-not-last:rounded-b-none group-not-last:border-b-1',
            'transition duration-50',

            'rounded-sm font-semibold',
            'border-2 shadow-brutal',
            'focus-visible:outline-none',

            'w-full',
            // sm
            'h-fixed-9 min-w-7 gap-1 text-sm',
        ],
    },
    defaultVariants: {
        intent: 'outline',
    },
    variants: {
        intent: {
            outline: {
                item: [
                    // LIGHT
                    'border-gray-800 bg-gray-50 text-gray-950 shadow-gray-800',

                    // DARK
                    'dark:border-gray-400 dark:bg-gray-600 dark:text-gray-200 dark:shadow-gray-300',

                    // HOVER
                    'hover:translate-[3px] hover:shadow-none',
                    // ACTIVE
                    'active:bg-gray-100 active:shadow-sm active:dark:bg-gray-700',
                    // FOCUS VISIBLE
                    'focus-visible:translate-[3px] focus-visible:shadow-none focus-visible:outline-none',
                    'focus-visible:ring-2 focus-visible:ring-offset-3',

                    // SELECTED
                    'data-selected:bg-gray-800 data-selected:text-gray-50',
                    'dark:data-selected:bg-gray-50 dark:data-selected:text-gray-900',
                    // OUTSIDE VIEW
                    'data-outside-view:border-gray-500 data-outside-view:bg-gray-200 data-outside-view:text-gray-500',
                    'dark:data-outside-view:border-gray-400 dark:data-outside-view:bg-gray-700 dark:data-outside-view:text-gray-400',
                ],
            },
        },
    },
})
