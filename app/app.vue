<script setup lang="ts">
  useHead({
    htmlAttrs: { lang: 'en' },
    titleTemplate: '%s — Jeet Gangwar',
    link: [
      {
        rel: 'stylesheet',
        href: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css',
      },
      { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      {
        rel: 'icon',
        type: 'image/png',
        href: '/favicon-dark.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        rel: 'icon',
        type: 'image/png',
        href: '/favicon-light.png',
        media: '(prefers-color-scheme: light)',
      },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
    ],
  })
</script>

<template>
  <div>
    <NuxtRouteAnnouncer />
    <NuxtLayout>
      <NuxtPage
        :transition="{
          name: 'page',
          mode: 'out-in',
        }"
      />
    </NuxtLayout>
  </div>
</template>

<style>
  .page-enter-active,
  .page-leave-active {
    transition: opacity 0.3s ease;
  }
  .page-enter-from,
  .page-leave-to {
    opacity: 0;
  }
</style>
