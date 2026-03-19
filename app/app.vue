<script setup lang="ts">
  useHead({
    htmlAttrs: { lang: 'en' },
    titleTemplate: '%s — Jeet Gangwar',
    link: [
      {
        rel: 'stylesheet',
        href: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css',
      },
    ],
  })
</script>

<template>
  <div>
    <NuxtRouteAnnouncer />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>
