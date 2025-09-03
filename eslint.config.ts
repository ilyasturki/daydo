import eslintConfigPrettier from 'eslint-config-prettier'
import antfu from '@antfu/eslint-config'

import antfuLint from './config/eslint/antfu'
import comments from './config/eslint/comments'
import drizzle from './config/eslint/drizzle'
import eslint from './config/eslint/eslint'
import imports from './config/eslint/imports'
import markdown from './config/eslint/markdown'
import node from './config/eslint/node'
import nuxt from './config/eslint/nuxt'
import security from './config/eslint/security'
import tseslint from './config/eslint/tseslint'
import unicorn from './config/eslint/unicorn'
import vue from './config/eslint/vue'
import vueOverrides from './config/eslint/vue-overrides'

// https://github.com/antfu/eslint-config
export default antfu(
    {
        stylistic: false,

        vue: {
            a11y: true,
        },
        typescript: true,

        ignores: [
            'server/database/migrations/',
            'eslint.config.ts',
            'config/**/*.ts',
        ],
    },
    eslint,
    tseslint,
    unicorn,
    vue,
    vueOverrides,
    nuxt,
    antfuLint,
    imports,
    node,
    drizzle,
    security,
    markdown,
    comments,
    { ...eslintConfigPrettier, name: 'prettier-compat' },
).override('antfu/node/rules', {
    rules: {
        'node/prefer-global/process': ['warn', 'always'],
    },
})
