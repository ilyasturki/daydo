/**
 * @see https://prettier.io/docs/en/configuration.html
 * @type {import("prettier").Config}
 */
const config = {
    experimentalTernaries: true,
    experimentalOperatorPosition: 'start',
    tabWidth: 4,
    semi: false,
    singleQuote: true,
    jsxSingleQuote: true,
    singleAttributePerLine: true,

    plugins: [
        '@ianvs/prettier-plugin-sort-imports',
        'prettier-plugin-tailwindcss',
    ],

    // tailwindcss plugin options
    tailwindStylesheet: './assets/css/main.css',
    tailwindAttributes: [
        'outer-class',
        'inner-class',
        'menu-class',
        'slot-class',
        'content-class',
        'daytask-class',
        'bg-class',
    ],
    tailwindFunctions: ['tw', 'cn', 'tv'],

    // sort imports plugin options
    importOrder: [
        // type imports
        '<TYPES>^(node:)',
        '<TYPES>',
        '<TYPES>^@(?!/)',
        // Node.js built-in modules
        '<BUILTIN_MODULES>',
        // Imports not matched by other special words or groups.
        '<THIRD_PARTY_MODULES>',
        // import starts with `@` but not starting with `/`
        '^@(?!/)',
        '',
        // project types
        '<TYPES>^@/',
        '<TYPES>^[.]',
        // project imports
        '^@/',
        // relative imports
        '^[.]',
    ],
    importOrderTypeScriptVersion: '5.8.3',
}

export default config
