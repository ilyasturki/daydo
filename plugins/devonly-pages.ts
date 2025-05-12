export default defineNuxtPlugin((nuxtApp) => {
    nuxtApp.hook('page:start', (pageComponent) => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const file = (pageComponent?.type as any).__file

        logger.debug('page:start', file)
    })
    nuxtApp.hook('page:loading:start', () => {
        logger.debug('page:loading:start')
    })
})
