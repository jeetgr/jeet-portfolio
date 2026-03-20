import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  future: {
    compatibilityVersion: 4,
  },

  modules: [
    '@nuxt/fonts',
    '@nuxtjs/color-mode',
    '@vueuse/motion/nuxt',
    '@nuxtjs/sitemap',
    '@vee-validate/nuxt',
  ],

  // Vee Validate
  veeValidate: {
    autoImports: true,
    componentNames: {
      Form: 'VeeForm',
      Field: 'VeeField',
      FieldArray: 'VeeFieldArray',
      ErrorMessage: 'VeeErrorMessage',
    },
  },

  // Fonts
  fonts: {
    families: [
      { name: 'Onest', provider: 'google', weights: [400, 500, 600, 700] },
      {
        name: 'DM Sans',
        provider: 'google',
        weights: [400, 500, 600],
        styles: ['normal', 'italic'],
      },
      { name: 'Geist Mono', provider: 'google', weights: [400, 500] },
    ],
  },

  // Color mode
  colorMode: {
    classSuffix: '',
    preference: 'system',
    fallback: 'dark',
  },

  // Motion directives
  runtimeConfig: {
    public: {
      motion: {
        directives: {
          'fade-up': {
            initial: { opacity: 0, y: 60 },
            visibleOnce: { opacity: 1, y: 0 },
          },
          'fade-in': {
            initial: { opacity: 0 },
            visibleOnce: { opacity: 1 },
          },
          'fade-left': {
            initial: { opacity: 0, x: -40 },
            visibleOnce: { opacity: 1, x: 0 },
          },
          'fade-right': {
            initial: { opacity: 0, x: 40 },
            visibleOnce: { opacity: 1, x: 0 },
          },
        },
      },
    },
  },

  // Sitemap
  site: {
    url: 'https://jeetgangwar.com',
    name: 'Jeet Gangwar',
  },
  sitemap: {
    zeroRuntime: true,
    exclude: ['/admin', '/admin/**'],
  },

  // CSS
  css: ['./app/assets/css/main.css'],

  // Vite
  vite: {
    optimizeDeps: {
      include: [
        '@orpc/client',
        '@orpc/client/fetch',
        '@vee-validate/valibot',
        'valibot',
        '@vue/devtools-core',
        '@vue/devtools-kit',
      ],
    },
    plugins: [tailwindcss()],
  },

  // Performance
  nitro: {
    compressPublicAssets: true,
    preset: 'bun',
  },

  experimental: {
    viewTransition: true, // native browser page transitions
    headNext: true, // faster head management
  },
})
