import { UMAMI_SCRIPT_URL, UMAMI_WEBSITE_ID } from '~~/shared/utils/umami'
import {
    isTrackedHostname,
    scrubUmamiPayload,
    UMAMI_BEFORE_SEND,
} from '~/utils/umami'

// Injected here rather than from the head: the handler exists before the
// tracker's first send.
export default defineNuxtPlugin(() => {
    if (import.meta.dev) return
    if (!isTrackedHostname(location.hostname)) return
    Object.assign(window, {
        [UMAMI_BEFORE_SEND]: (_type: string, payload: object) =>
            scrubUmamiPayload(payload),
    })
    const script = document.createElement('script')
    script.src = UMAMI_SCRIPT_URL
    script.defer = true
    script.dataset.websiteId = UMAMI_WEBSITE_ID
    script.dataset.beforeSend = UMAMI_BEFORE_SEND
    document.head.append(script)
})
