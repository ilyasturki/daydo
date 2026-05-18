const sharedImports = [
    {
        from: '#shared/utils/routes',
        name: 'LANDING_ROUTE',
    },
    {
        from: '#shared/utils/routes',
        name: 'AUTH_ROUTE',
    },
    {
        from: '#shared/utils/routes',
        name: 'TASKS_ROUTE',
    },
    {
        from: '#shared/utils/routes',
        name: 'PREFERENCES_ROUTE',
    },
    {
        from: '#shared/utils/create-logger',
        name: 'createLogger',
    },
    {
        from: '#shared/utils/create-logger',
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
