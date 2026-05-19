import { useNavigatorLanguage } from '@vueuse/core'

// SSR-safe locale ref: 'en-US' on SSR and first client render,
// then navigator.language after mount. Use with toLocaleString to
// avoid hydration text mismatches.
export function useLocale() {
    const { language } = useNavigatorLanguage()
    const locale = ref('en-US')
    onMounted(() => {
        if (language.value) locale.value = language.value
    })
    watch(language, (v) => {
        if (v) locale.value = v
    })
    return locale
}
