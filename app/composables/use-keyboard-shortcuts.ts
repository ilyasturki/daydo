import type { UseMagicKeysReturn } from '@vueuse/core'
import { useMagicKeys } from '@vueuse/core'

export const hotkeys = [
    {
        key: 'Ctrl+Z',
        command: 'undo',
    },
    {
        key: 'Ctrl+Y',
        command: 'redo',
    },
] as const

type HotkeyEntry = (typeof hotkeys)[number]
type MagicKeys = UseMagicKeysReturn<false>
type FinalHotkeys = {
    [Entry in HotkeyEntry as Entry['command']]: MagicKeys[Entry['key']]
}

export function useKeyboardShortcuts() {
    const keys = useMagicKeys({
        passive: false,
    })

    const finalHotkeys = {} as FinalHotkeys

    for (const hotkey of hotkeys) {
        const { key, command } = hotkey
        const keyCombination = keys[key]
        if (keyCombination) {
            finalHotkeys[command] = keyCombination
        }
    }

    return finalHotkeys
}
