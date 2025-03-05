type OfetchOptions = Parameters<typeof $fetch>[1]

export async function safeFetch(url: string, options?: OfetchOptions) {
    let success = false

    await $fetch(url, {
        ...options,
        onResponse({ response }) {
            if (!response.ok) {
                return
            }

            // successful api call
            success = true
        },
        // useless
        onResponseError() {},
    }).catch(() => {})

    return { success }
}
