import js from '@eslint/js';
import globals from 'globals';
import prettierConfig from 'eslint-config-prettier';
import prettierPlugin from 'eslint-plugin-prettier';

export default [
    js.configs.recommended,
    {
        files: ['**/*.{js,mjs,cjs}'],
        plugins: {
            prettier: prettierPlugin,
        },
        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',
            globals: {
                ...globals.node,
            },
        },
        rules: {
            // Связка с Prettier:
            'prettier/prettier': [
                'error',
                {
                    printWidth: 80,
                    tabWidth: 4,
                    useTabs: false,
                    singleQuote: true,
                    semi: true,
                    endOfLine: 'lf',
                    trailingComma: 'es5',
                },
            ],
            // Явные правила ESLint:
            indent: ['error', 4], // 4 пробела
            quotes: ['error', 'single'],
            semi: ['error', 'always'], // Всегда точки с запятой
            'linebreak-style': ['error', 'unix'], // LF (Unix-style)
            'no-unused-vars': 'warn',
            'no-console': 'off',
        },
    },
    prettierConfig, // Отключает конфликты
];
