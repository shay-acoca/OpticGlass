import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist', 'playwright-report', 'test-results']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
    rules: {
      // `motion` is used as <motion.div>, which the core rule does not see.
      // Leftover unused variables are reported as warnings until a cleanup pass.
      'no-unused-vars': ['warn', { varsIgnorePattern: '^([A-Z_]|motion$)', caughtErrors: 'none' }],
      // React Compiler readiness checks added in eslint-plugin-react-hooks v7.
      // The code predates them and works; kept visible as warnings, not errors.
      'react-hooks/set-state-in-effect': 'warn',
      'react-hooks/immutability': 'warn',
      'react-hooks/purity': 'warn',
      'react-hooks/preserve-manual-memoization': 'warn',
      'react-hooks/use-memo': 'warn',
      'react-refresh/only-export-components': 'warn',
    },
  },
  {
    // Build and test configuration runs in Node.
    files: ['*.config.js', 'scripts/**/*.{js,mjs}', 'e2e/**/*.js', 'tests/**/*.js'],
    languageOptions: { globals: { ...globals.node } },
  },
])
