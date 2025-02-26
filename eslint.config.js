import globals from 'globals'
import pluginJs from '@eslint/js'
import tseslint from 'typescript-eslint'
import pluginVue from 'eslint-plugin-vue'
import pluginNuxt from '@nuxt/eslint-plugin'
import eslintConfigPrettier from 'eslint-config-prettier'

/** @type {import('eslint').Linter.Config[]} */
export default [
    {
        name: 'ignores',
        ignores: ['.nuxt/*'],
    },
    {
        name: 'general-rules',
        files: ['**/*.{js,mjs,cjs,ts,vue}'],
    },
    {
        name: 'globals',
        languageOptions: { globals: globals.browser },
    },
    {
        ...pluginJs.configs.recommended,
        name: 'jsEslintParser',
        rules: {
            // Issue with nuxt. Typescript handle this anyway
            'no-undef': 'off',
        },
    },
    ...tseslint.configs.recommended,
    ...pluginVue.configs['flat/essential'],
    {
        name: 'vue-overrides',
        rules: {
            'vue/multi-word-component-names': 'off',
        },
    },
    {
        name: 'vue-tseslint',
        files: ['**/*.vue'],
        languageOptions: {
            parserOptions: { parser: tseslint.parser },
        },
    },
    {
        name: 'nuxt',
        plugins: {
            nuxt: pluginNuxt,
        },
        rules: {
            'nuxt/prefer-import-meta': 'error',
        },
    },
    {
        ...eslintConfigPrettier,
        name: 'prettier',
    },
]
