import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  future: {
    compatibilityVersion: 4,
  },
  modules: ['@nuxt/fonts', '@nuxtjs/color-mode', '@vueuse/motion/nuxt'],
  runtimeConfig: {
    public: {
      motion: {
        directives: {
          'fade-up': {
            initial: { opacity: 0, y: 60 },
            visible: { opacity: 1, y: 0 },
            transition: { duration: 600, ease: 'easeOut' },
          },
          'fade-in': {
            initial: { opacity: 0 },
            visible: { opacity: 1 },
            transition: { duration: 500, ease: 'easeOut' },
          },
          'fade-left': {
            initial: { opacity: 0, x: -40 },
            visible: { opacity: 1, x: 0 },
            transition: { duration: 600, ease: 'easeOut' },
          },
          'fade-right': {
            initial: { opacity: 0, x: 40 },
            visible: { opacity: 1, x: 0 },
            transition: { duration: 600, ease: 'easeOut' },
          },
        },
      },
    },
  },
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
