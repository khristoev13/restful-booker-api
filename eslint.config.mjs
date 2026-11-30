// @ts-check
import eslint from '@eslint/js';
import { defineConfig } from 'eslint/config';
import playwright from 'eslint-plugin-playwright';
import tseslint from 'typescript-eslint';

export default defineConfig(
  { ignores: ['playwright-report/', 'test-results/', 'blob-report/'] },
  {
    files: ['**/*.ts'],
    extends: [eslint.configs.recommended, tseslint.configs.recommendedTypeChecked],
    languageOptions: { parserOptions: { projectService: true } },
  },
  {
    // Project rules for spec files: no loops, timeouts, console output or pauses.
    files: ['**/*.spec.ts'],
    extends: [playwright.configs['flat/recommended']],
    rules: {
      'no-console': 'error',
      'playwright/no-page-pause': 'error',
      'playwright/no-wait-for-timeout': 'error',
      // Skipping is allowed for known bugs; add a TODO comment with the reason.
      'playwright/no-skipped-test': 'off',
      // Focusing is allowed for local runs; `forbidOnly` still rejects it on CI.
      'playwright/no-focused-test': 'off',
      'no-restricted-syntax': [
        'error',
        {
          selector:
            ':matches(ForStatement, ForInStatement, ForOfStatement, WhileStatement, DoWhileStatement, CallExpression[callee.property.name="forEach"])',
          message: 'No loops in spec files. Move the iteration to a page object or helper.',
        },
        {
          selector:
            ':matches(CallExpression[callee.name=/^(setTimeout|setInterval)$/], CallExpression[callee.property.name=/^(setTimeout|setInterval|setDefaultTimeout|setDefaultNavigationTimeout|slow)$/], Property[key.name="timeout"])',
          message: 'No timeouts in spec files. Rely on auto-waiting and web-first assertions.',
        },
      ],
    },
  },
);
