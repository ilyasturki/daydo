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

    // prettier-plugin-tailwindcss
    plugins: ['prettier-plugin-tailwindcss'],
    tailwindStylesheet: './assets/css/main.css',
    tailwindFunctions: ['tw', 'cva', 'tv'],
}

export default config
