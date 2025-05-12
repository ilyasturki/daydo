type OfetchOptions = Parameters<typeof $fetch>[1]

export async function safeFetch(url: string, options?: OfetchOptions) {
    let success = false

    await $fetch(url, {
        ...options,
        onResponse({ response }) {
            logger.info('Response', response)
            if (!response.ok) {
                logger.error('Request failed', response)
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
