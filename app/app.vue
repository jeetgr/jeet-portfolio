<script setup lang="ts">
  useHead({
    htmlAttrs: { lang: 'en' },
    titleTemplate: '%s — Jeet Gangwar',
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
