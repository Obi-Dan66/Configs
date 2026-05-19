import antfu from '@antfu/eslint-config'

export default antfu(
  {
    react: true,
    typescript: true,
    ignores: [
      '**/_metronic', // vendor files
      'build', // build output
      'node_modules', // dependencies
    ],
  },
  {
    files: ['**/*.ts', '**/*.tsx'],
    languageOptions: {
      parserOptions: {
        project: './tsconfig.json',
        tsconfigRootDir: import.meta.dirname,
      },
    },
    settings: {
      'import-x/resolver': {
        typescript: true,
        node: false,
      },
    },
    rules: {},
  },
  {
    rules: {
      /* -------------------- React -------------------- */
      'react-refresh/only-export-components': 'off',
      'react/no-useless-fragment': 'warn',
      'react/prop-types': 'off',
      'react-hooks/exhaustive-deps': 'warn',

      /* ------------------ JS / TS ------------------- */
      'no-nested-ternary': 'error',
      'no-console': ['error', { allow: ['warn', 'error'] }],
      eqeqeq: ['error', 'always'],
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/consistent-type-assertions': ['warn', { assertionStyle: 'never' }],
      '@typescript-eslint/no-unnecessary-type-assertion': 'error',
      '@typescript-eslint/consistent-type-imports': ['error', { prefer: 'type-imports' }],
      /* ------------------- General ------------------- */
      'prefer-const': 'error',
      'no-extra-boolean-cast': 'warn',
      'no-extra-semi': 'warn',
      /* ------------------- Import ------------------- */
      'import-x/no-duplicates': 'off',
      'import-x/no-self-import': 'off',
      'perfectionist/sort-imports': 'off'
    },
  },
)
