import type { TypedFlatConfigItem } from '@antfu/eslint-config'
import securityNodePlugin from 'eslint-plugin-security-node'

export default <TypedFlatConfigItem>{
    name: 'yasso/node',
    files: ['server/**/*.ts', 'shared/**/*.ts'],
    plugins: {
        'security-node': securityNodePlugin,
    },
    rules: {
        ...securityNodePlugin.configs.recommended.rules,
        'node/callback-return': 'warn',
        'node/file-extension-in-import': ['warn', 'never'],
        'node/no-callback-literal': 'warn',
        'node/no-extraneous-import': 'warn',
        'node/no-process-env': 'warn',
        'node/no-process-exit': 'warn',
        'node/no-sync': 'warn',
        'node/no-top-level-await': 'warn',
        'node/no-unpublished-bin': 'warn',
        'node/no-unpublished-import': 'warn',
        'node/prefer-global/text-decoder': 'warn',
        'node/prefer-global/url-search-params': 'warn',
        'node/prefer-node-protocol': 'warn',
        'node/prefer-promises/dns': 'warn',
        'node/prefer-promises/fs': 'warn',
        'node/hashbang': 'warn',
    },
}
