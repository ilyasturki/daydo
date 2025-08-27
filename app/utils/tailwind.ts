import type { ClassValue } from 'clsx'
import { clsx } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'
import { createTV } from 'tailwind-variants'

const twMergeConfig = {
    theme: {
        color: ['gray', 'primary', 'secondary', 'pending', 'completed'],
        shadow: ['brutal', 'brutal-md', 'brutal-lg'],
    },
}

const twMerge = extendTailwindMerge({
    extend: twMergeConfig,
})
export const tv = createTV({
    twMergeConfig,
})
export type { VariantProps } from 'tailwind-variants'

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

export const tw = <T extends TemplateStringsArray | string>(
    tailwindClasses: T,
) => tailwindClasses
