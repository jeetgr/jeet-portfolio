<script setup lang="ts">
  const year = new Date().getFullYear()


  const links = [
    { label: 'GitHub', href: 'https://github.com/jeetgr' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/jeet-gangwar' },
    { label: 'Email', href: 'mailto:jeetgangwar625@gmail.com' },
  ]
</script>

<template>
  <footer class="border-t border-zinc-200 py-8 dark:border-zinc-800">
    <div
      class="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 sm:flex-row"
    >
      <p class="text-sm text-zinc-500 dark:text-zinc-500">
        © {{ year }} Jeet Gangwar. Built with Nuxt & Tailwind.
      </p>

      <div class="flex items-center gap-6">
        <a
          v-for="link in links"
          :key="link.label"
          :href="link.href"
          target="_blank"
          rel="noopener noreferrer"
          class="text-sm text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-white"
        >
          {{ link.label }}
        </a>
      </div>
    </div>
  </footer>
</template>
