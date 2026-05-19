import { fixupPluginRules } from "@eslint/compat";
import reactPlugin from "eslint-plugin-react";
import reactHooksPlugin from "eslint-plugin-react-hooks";
import reactRedux from "eslint-plugin-react-redux";
import tseslint from "typescript-eslint";
import importPlugin from "eslint-plugin-import";
import jsxA11y from "eslint-plugin-jsx-a11y";
import prettierPlugin from "eslint-plugin-prettier";
import prettierConfig from "eslint-config-prettier";
import nextPlugin from "@next/eslint-plugin-next";
import globals from "globals";
import tsParser from "@typescript-eslint/parser";
import js from "@eslint/js";

export default [
    {
        ignores: [
            'eslint.config.mjs',
            'instrumentation-client.ts',
            '**/*.css',
            '**/*.sass',
            '**/*.scss',
            '**/*.svg',
            '**/*.png',
            '**/*.jpg',
            '**/*.jpeg',
            '**/node_modules',
            '**/public',
            '**/build',
            '**/coverage',
            '**/storybook-static',
            '**/*.d.ts',
            '**/*.hbs',
            '**/next.config.js',
            '**/.next',
        ],
    },
    js.configs.recommended,
    ...tseslint.configs.recommended,
    {
        files: ['**/*.{js,mjs,cjs,jsx,ts,tsx}'],
        plugins: {
            react: fixupPluginRules(reactPlugin),
            'react-hooks': fixupPluginRules(reactHooksPlugin),
            'react-redux': fixupPluginRules(reactRedux),
            import: fixupPluginRules(importPlugin),
            'jsx-a11y': fixupPluginRules(jsxA11y),
            '@next/next': fixupPluginRules(nextPlugin),
            prettier: prettierPlugin,
        },

        languageOptions: {
            globals: {
                ...globals.browser,
                ...globals.node,
                ...globals.es2021,
            },

            parser: tsParser,
            ecmaVersion: 12,
            sourceType: 'module',

            parserOptions: {
                project: './tsconfig.eslint.json',
                ecmaFeatures: {
                    jsx: true,
                },
            },
        },

        settings: {
            react: {
                version: 'detect',
            },
            'import/resolver': {
                typescript: {
                    alwaysTryTypes: true,
                    project: './tsconfig.json',
                },
                node: {
                    extensions: ['.js', '.jsx', '.ts', '.tsx'],
                },
            },
        },

        rules: {
            '@typescript-eslint/consistent-type-assertions': [
                'warn',
                {
                    assertionStyle: 'never',
                },
            ],

            '@typescript-eslint/no-unnecessary-type-assertion': 'error',
            '@next/next/no-img-element': 'warn',
            '@typescript-eslint/ban-ts-comment': 'warn',
            'no-use-before-define': 'off',
            'react/jsx-props-no-spreading': 'off',
            'react/display-name': 'off',
            '@typescript-eslint/no-use-before-define': 'error',
            '@typescript-eslint/no-var-requires': 'off',
            'no-case-declarations': 'warn',
            'no-empty': 'warn',
            'no-useless-catch': 'warn',
            '@typescript-eslint/no-explicit-any': 'warn',
            '@typescript-eslint/no-unused-expressions': 'warn',

            '@typescript-eslint/no-unused-vars': [
                'warn',
                {
                    argsIgnorePattern: '_',
                    varsIgnorePattern: '_',
                },
            ],

            'react/jsx-filename-extension': [
                'warn',
                {
                    extensions: ['.tsx'],
                },
            ],

            'import/extensions': [
                'error',
                'ignorePackages',
                {
                    ts: 'never',
                    tsx: 'never',
                },
            ],

            'no-shadow': 'off',
            '@typescript-eslint/no-shadow': 'error',
            '@typescript-eslint/strict-boolean-expressions': 'off',
            'react-hooks/rules-of-hooks': ['warn'],
            'react-hooks/exhaustive-deps': 'off',
            'import/prefer-default-export': 'off',
            'react/prop-types': 'off',

            'react/function-component-definition': [
                'error',
                {
                    namedComponents: 'arrow-function',
                    unnamedComponents: 'arrow-function',
                },
            ],

            '@typescript-eslint/no-non-null-assertion': 'off',

            'no-console': [
                'error',
                {
                    allow: ['warn', 'error'],
                },
            ],

        "prettier/prettier": ["error", {
            endOfLine: "auto",
        }],

            'no-nested-ternary': 'error',
        },
    },
    prettierConfig,
    {
        files: ['src/utils/translate/**'],

        rules: {
            'react-hooks/rules-of-hooks': 'off',
        },
    },
]
