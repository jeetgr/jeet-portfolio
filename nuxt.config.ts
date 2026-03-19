import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  future: {
    compatibilityVersion: 4,
  },
  modules: ['@nuxt/fonts', '@nuxtjs/color-mode'],
  colorMode: {
    classSuffix: '', // makes it .dark not .dark-mode
    preference: 'system', // respects OS preference by default
    fallback: 'dark', // fallback if system preference unknown
  },

  fonts: {
    families: [
      {
        name: 'Onest',
        provider: 'google',
        weights: [400, 500, 600, 700],
        styles: ['normal'],
      },
      {
        name: 'DM Sans',
        provider: 'google',
        weights: [400, 500, 600],
        styles: ['normal', 'italic'],
      },
      {
        name: 'Geist Mono',
        provider: 'google',
        weights: [400, 500],
        styles: ['normal'],
      },
    ],
  },
  css: ['./app/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()],
  },
})
