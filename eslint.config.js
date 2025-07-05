import eslintConfigPrettier from 'eslint-config-prettier'
import antiTrojanSource from 'eslint-plugin-anti-trojan-source'
import drizzle from 'eslint-plugin-drizzle'
import securityNode from 'eslint-plugin-security-node'
import pluginVue from 'eslint-plugin-vue'
import globals from 'globals'
import tseslint from 'typescript-eslint'
import eslint from '@eslint/js'
import pluginNuxt from '@nuxt/eslint-plugin'

/** @type {import('eslint').Linter.Config[]} */
export default [
    {
        name: 'ignores',
        ignores: ['.nuxt/*', 'dist/*'],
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
        ...eslint.configs.recommended,
        name: 'javascript-eslint',
        rules: {
            'no-console': 'warn',
            // Issue with nuxt. Typescript handle this anyway
            'no-undef': 'off',
            // Always uses @ or ./ for import
            'no-restricted-imports': [
                'error',
                {
                    patterns: [
                        {
                            // ban anything starting with "~/"
                            group: ['~/*'],
                            message:
                                "❌ Please import from '@/…' instead of '~/…'",
                        },
                        {
                            // ban relative parent imports
                            group: ['../*'],
                            message:
                                "❌ Please use '@/…' imports rather than relative paths",
                        },
                    ],
                },
            ],
        },
    },
    ...tseslint.configs.strict,
    {
        // Enable type checking rules
        name: 'typescript-eslint-parser',
        languageOptions: {
            parserOptions: {
                projectService: true,
                tsconfigRootDir: import.meta.dirname,
                extraFileExtensions: ['.vue'],
            },
        },
    },
    {
        name: 'typescript-eslint-overrides',
        rules: {
            // Variable starting with '_' will be ignored
            '@typescript-eslint/no-unused-vars': [
                'error',
                {
                    args: 'all',
                    argsIgnorePattern: '^_',
                    caughtErrors: 'all',
                    caughtErrorsIgnorePattern: '^_',
                    destructuredArrayIgnorePattern: '^_',
                    varsIgnorePattern: '^_',
                    ignoreRestSiblings: true,
                },
            ],

            // Too many false positives
            // '@typescript-eslint/no-unsafe-call': 'off',
            // '@typescript-eslint/no-unsafe-member-access': 'off',
            // '@typescript-eslint/no-unsafe-assignment': 'off',
            // '@typescript-eslint/no-unsafe-argument': 'off',
            // '@typescript-eslint/no-unsafe-return': 'off',
            // '@typescript-eslint/restrict-template-expressions': 'off',
            // '@typescript-eslint/no-redundant-type-constituents': 'off',
        },
    },
    {
        name: 'typescript-eslint-for-vue',
        files: ['**/*.vue'],
        rules: {
            // void can be used on vue slots
            '@typescript-eslint/no-invalid-void-type': 'off',
        },
    },
    ...pluginVue.configs['flat/recommended'],
    {
        name: 'vue-overrides',
        rules: {
            'vue/multi-word-component-names': 'off',
            'vue/require-default-prop': 'off',
            'vue/block-order': [
                'error',
                {
                    order: ['script', 'template', 'style'],
                },
            ],
        },
    },
    {
        name: 'vue-tseslint-parser',
        files: ['**/*.vue'],
        languageOptions: {
            parserOptions: {
                projectService: true,
                tsconfigRootDir: import.meta.dirname,
                parser: tseslint.parser,
            },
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
        name: 'security-node',
        plugins: {
            'security-node': securityNode,
        },
        rules: {
            ...securityNode.configs.recommended.rules,
        },
    },
    {
        name: 'anti-trojan-source',
        plugins: {
            'anti-trojan-source': antiTrojanSource,
        },
        rules: {
            ...antiTrojanSource.configs.recommended.rules,
        },
    },
    {
        // https://github.com/drizzle-team/drizzle-orm/issues/2491
        name: 'drizzle',
        plugins: {
            drizzle,
        },
        rules: {
            ...drizzle.configs.all.rules,
            'drizzle/enforce-update-with-where': [
                'error',
                {
                    drizzleObjectName: ['db', 'database'],
                },
            ],
            'drizzle/enforce-delete-with-where': [
                'error',
                {
                    drizzleObjectName: ['db', 'database'],
                },
            ],
        },
    },
    {
        ...eslintConfigPrettier,
        name: 'prettier',
    },
]
