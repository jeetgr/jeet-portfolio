import { defineConfig } from 'oxlint'

export default defineConfig({
  plugins: ['typescript', 'unicorn', 'import', 'vue'],
  env: {
    browser: true,
    node: true,
  },
  options: {
    typeAware: true,
  },
  categories: {
    correctness: 'error',
    suspicious: 'warn',
  },
  rules: {
    // catches unhandled promises — the #1 async bug
    'typescript/no-floating-promises': 'error',
    // catches unsafe promise usage in callbacks
    'typescript/no-misused-promises': 'error',
    // catches accidental any spreading
    'typescript/no-unsafe-assignment': 'warn',
    // good practice
    'typescript/no-explicit-any': 'warn',
    'no-console': 'warn',
  },
  overrides: [
    {
      // relax rules in config files
      files: ['*.config.ts', 'nuxt.config.ts'],
      rules: {
        'no-console': 'off',
      },
    },
  ],
})
