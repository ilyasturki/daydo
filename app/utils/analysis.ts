import { logger } from '~~/shared/utils/logger'

export function analyzePerformance<T>(fn: () => T) {
    if (!import.meta.dev) {
        return fn()
    }

    const start = performance.now()
    const result = fn()
    const end = performance.now()

    logger.info(
        `analyzeTaskPerformance execution time: ${(end - start).toFixed(2)}ms`,
    )

    return result
}
