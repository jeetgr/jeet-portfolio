import { defineConfig } from 'oxfmt'

export default defineConfig({
  printWidth: 100,
  tabWidth: 2,
  useTabs: false,
  semi: false,
  singleQuote: true,
  bracketSpacing: true,
  arrowParens: 'always',
  vueIndentScriptAndStyle: true,
  sortPackageJson: true,
  sortTailwindcss: {},
  ignorePatterns: ['node_modules', '.nuxt', '.output', 'dist', '.vscode', '**/db/migrations/**'],
})
