import { useColorMode } from '@vueuse/core'

export type ColorMode = 'light' | 'dark' | 'auto'

export function useColorScheme() {
    const cookie = useCookie<ColorMode>('color-mode', { default: () => 'auto' })

    const { store } = useColorMode({
        attribute: 'data-theme',
        initialValue: cookie.value,
    })

    watch(store, (v) => {
        if (cookie.value === v) return
        cookie.value = v as ColorMode
    })

    const mode = computed(() => store.value as ColorMode)

    function setMode(v: ColorMode) {
        if (store.value === v) return
        store.value = v
    }

    return { mode, setMode }
}
