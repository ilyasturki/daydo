const sharedImports = [
    {
        from: '#shared/utils/app-url',
        name: 'HOME_URL',
    },
    {
        from: '#shared/utils/app-url',
        name: 'AUTH_URL',
    },
    {
        from: '#shared/utils/app-url',
        name: 'TASKS_URL',
    },
    {
        from: '#shared/utils/create-logger.ts',
        name: 'createLogger',
    },
    {
        from: '#shared/utils/create-logger.ts',
        name: 'LogLevels',
    },
]

const appImports = [
    {
        from: '~/utils/tailwind',
        name: 'cn',
    },
    {
        from: '~/utils/tailwind',
        name: 'tw',
    },
]

export const appAutoImport = [...sharedImports, ...appImports]
export const serverAutoImport = [...sharedImports]
