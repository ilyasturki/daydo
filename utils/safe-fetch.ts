type OfetchOptions = Parameters<typeof $fetch>[1]

export async function safeFetch(url: string, options?: OfetchOptions) {
    let success = false

    await $fetch(url, {
        ...options,
        onResponse({ response }) {
            if (!response.ok) {
                // console.error('ERROR adding task :', response.statusText)
                return
            }

            // successful api call
            // console.log('response', response)
            success = true
        },
        // useless
        onResponseError() {},
    }).catch(() => {})

    return { success }
}
