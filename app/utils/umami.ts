import { SITE_HOSTNAMES } from '../../shared/utils/umami'

// The name script.js's data-before-send looks up on window at each send.
export const UMAMI_BEFORE_SEND = 'umamiBeforeSend'

// The OAuth callback's one-time code and its CSRF state.
const SECRET_PARAMS = ['code', 'state']

type Payload = { url?: string; referrer?: string }

export function isTrackedHostname(hostname: string): boolean {
    return (SITE_HOSTNAMES as readonly string[]).includes(hostname)
}

// Umami stores every URL it is sent: a secret never leaves the browser.
export function scrubUmamiPayload<P extends Payload>(payload: P): P {
    return {
        ...payload,
        url: payload.url && withoutSecrets(payload.url),
        referrer: payload.referrer && withoutSecrets(payload.referrer),
    }
}

const BASE = 'https://daydo.invalid'

function withoutSecrets(raw: string): string {
    let url: URL
    try {
        url = new URL(raw, BASE)
    } catch {
        return raw
    }
    if (!SECRET_PARAMS.some((k) => url.searchParams.has(k))) return raw
    for (const k of SECRET_PARAMS) url.searchParams.delete(k)
    return url.origin === BASE ?
            url.pathname + url.search + url.hash
        :   url.toString()
}
