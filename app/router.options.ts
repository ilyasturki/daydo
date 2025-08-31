import type { RouterConfig } from '@nuxt/schema'

const logger = createLogger({ tag: 'router', level: LogLevels.debug })

function isPathDelayed(path: string) {
    // Delay ui page because of async component loading
    if (path.startsWith('/ui/')) {
        return true
    }

    return false
}

// https://router.vuejs.org/api/interfaces/routeroptions.html#routes
export default {
    async scrollBehavior(to, from, savedPosition) {
        logger.trace('scrollBehavior', { from, to, savedPosition })

        // Delay only if the path changed and the path should be delayed
        if (from.path !== to.path && isPathDelayed(to.path)) {
            const delayedMs = 200
            logger.trace(`scrollBehavior delayed for ${delayedMs} ms`)
            await new Promise((resolve) => {
                setTimeout(resolve, delayedMs)
            })
        }

        // respect browser back/forward
        if (savedPosition) {
            logger.trace('to saved position', savedPosition)
            return savedPosition
        }

        // anchor links
        if (to.hash) {
            const el = document.querySelector(to.hash)
            if (el) {
                logger.trace('to hash', to.hash)
                return { el: to.hash, behavior: 'smooth' }
            }
        }

        // default: scroll to top
        logger.trace('scroll to top')
        return { left: 0, top: 0 }
    },
} satisfies RouterConfig
