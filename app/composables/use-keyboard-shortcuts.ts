import type { ComputedRef } from 'vue'
import { useMagicKeys } from '@vueuse/core'

export function useKeyboardShortcuts(): {
    undo: ComputedRef<boolean>
    redo: ComputedRef<boolean>
} {
    const keys = useMagicKeys({
        passive: false,
    })

    return {
        // oxlint-disable-next-line typescript/no-non-null-assertion
        undo: keys['Ctrl+Z']!,
        // oxlint-disable-next-line typescript/no-non-null-assertion
        redo: keys['Ctrl+Y']!,
    }
}
