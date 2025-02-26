type OfetchOptions = Parameters<typeof $fetch>[1]

export async function safeFetch(url: string, options?: OfetchOptions) {
    let success = false

    await $fetch(url, {
        ...options,
        onResponse({ response }) {
            if (response.ok && response._data.success) {
                // successful api call
                // console.log('response', response)
                success = true
                return
            }

            // console.error('ERROR adding task :', response.statusText)
        },
        // useless
        onResponseError() {},
    }).catch(() => {})

    return { success }
}
