import { defineConfig } from 'oxfmt'

export default defineConfig({
  printWidth: 80,
  tabWidth: 2,
  useTabs: false,
  semi: false,
  singleQuote: true,
  bracketSpacing: true,
  arrowParens: 'always',
  vueIndentScriptAndStyle: true,
  sortImports: {},
  sortPackageJson: true,
  sortTailwindcss: {},
  ignorePatterns: [
    'node_modules',
    '.nuxt',
    '.output',
    'dist',
    '.vscode',
    '**/db/migrations/**',
  ],
})
