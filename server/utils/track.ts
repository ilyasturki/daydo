import { SITE_HOSTNAMES, UMAMI_WEBSITE_ID } from '../../shared/utils/umami'

export type ProductEvent = 'signup' | 'task_created' | 'task_completed'

// Umami drops every User-Agent its isbot (^5) matches: "Daydo/1" and
// "(compatible; …)" both are bots, this one is not.
const USER_AGENT = 'Mozilla/5.0 (X11; Linux x86_64) Daydo'

// The account id rides in the event data, never as the payload `id`: that
// would make it an Umami session, i.e. identify. `data` never carries personal
// data.
export function track(
    name: ProductEvent,
    accountId: string,
    data: Record<string, string> = {},
): void {
    void send(name, accountId, data).catch(() => {})
}

async function send(
    name: ProductEvent,
    accountId: string,
    data: Record<string, string>,
) {
    const api = useRuntimeConfig().umamiApiUrl
    if (!api) return
    await fetch(`${api.replace(/\/$/, '')}/api/send`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'User-Agent': USER_AGENT,
        },
        body: JSON.stringify({
            type: 'event',
            payload: {
                website: UMAMI_WEBSITE_ID,
                hostname: SITE_HOSTNAMES[0],
                url: '/app',
                name,
                data: { ...data, accountId },
            },
        }),
        signal: AbortSignal.timeout(5000),
    })
}
