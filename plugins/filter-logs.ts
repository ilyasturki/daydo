/* eslint-disable no-console */

export default defineNuxtPlugin(() => {
    if (import.meta.env.DEV) {
        // https://github.com/nuxt/nuxt/discussions/25973#discussioncomment-12203169-permalink
        const originalInfo = console.info
        console.info = (...args) => {
            if (
                typeof args[0] === 'string'
                && args[0].includes('<Suspense> is an experimental feature')
            ) {
                return // terminate msg
            }
            originalInfo(...args)
        }
    }
})
