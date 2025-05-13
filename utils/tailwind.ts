import type { ClassValue } from 'clsx'
import { clsx } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

const twMerge = extendTailwindMerge({
    extend: {
        theme: {
            color: ['gray', 'accent'],
            shadow: ['brutal', 'brutal-md', 'brutal-lg'],
        },
    },
})

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

export const tw = <T extends TemplateStringsArray | string>(
    tailwindClasses: T,
) => tailwindClasses
