import { createConsola, LogLevels } from 'consola'

export { LogLevels } from 'consola'

const devLogLevel = LogLevels.info
const prodLogLevel = LogLevels.silent

export interface LoggerOptions {
    level?: number
    tag?: string
}

export function createLogger(
    options?: LoggerOptions,
): ReturnType<typeof createConsola>
export function createLogger(
    tag: string,
    level?: number,
): ReturnType<typeof createConsola>
export function createLogger(
    first?: string | LoggerOptions,
    second?: number,
) {
    let tag: string | undefined
    let level: number | undefined

    if (typeof first === 'string') {
        tag = first
        level = second
    } else if (first !== undefined) {
        tag = first.tag
        level = first.level
    }

    const loggerInstance = createConsola({
        level: import.meta.dev ? (level ?? devLogLevel) : prodLogLevel,
    })

    return tag === undefined ? loggerInstance : loggerInstance.withTag(tag)
}

// 0: Fatal and Error
// 1: Warnings
// 2: Normal logs
// 3: Informational logs, success, fail, ready, start, ...
// 4: Debug logs
// 5: Trace logs
// -999: Silent
// +999: Verbose logs
