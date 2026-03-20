<script setup lang="ts">
  const links = [
    { label: 'About', to: '#about' },
    { label: 'Projects', to: '#projects' },
    { label: 'Skills', to: '#skills' },
    { label: 'Contact', to: '#contact' },
  ]


  const isMenuOpen = ref(false)


  const toggleMenu = () => {
    isMenuOpen.value = !isMenuOpen.value
  }
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 border-b border-zinc-200 bg-white/80 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/80"
  >
    <nav class="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
      <!-- Logo -->
      <NuxtLink
        to="/"
        class="hover:text-brand dark:hover:text-brand font-mono text-sm font-medium text-zinc-900 transition-colors dark:text-white"
      >
        <span class="text-brand">@</span>jeetgr
      </NuxtLink>

      <!-- Desktop links -->
      <ul class="hidden items-center gap-8 md:flex">
        <li v-for="link in links" :key="link.label">
          <a
            :href="link.to"
            class="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
          >
            {{ link.label }}
          </a>
        </li>
      </ul>

      <!-- Right side: dark mode + mobile menu -->
      <div class="flex items-center gap-3">
        <AppThemeToggle />

        <!-- Mobile menu button -->
        <button
          class="rounded-lg p-2 text-zinc-600 transition-colors hover:bg-zinc-100 md:hidden dark:text-zinc-400 dark:hover:bg-zinc-800"
          :aria-label="isMenuOpen ? 'Close menu' : 'Open menu'"
          @click="toggleMenu"
        >
          <svg
            v-if="!isMenuOpen"
            xmlns="http://www.w3.org/2000/svg"
            class="size-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
          <svg
            v-else
            xmlns="http://www.w3.org/2000/svg"
            class="size-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
    </nav>

    <!-- Mobile menu -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="isMenuOpen"
        class="border-t border-zinc-200 bg-white md:hidden dark:border-zinc-800 dark:bg-zinc-950"
      >
        <ul class="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-4">
          <li v-for="link in links" :key="link.label">
            <a
              :href="link.to"
              class="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              @click="isMenuOpen = false"
            >
              {{ link.label }}
            </a>
          </li>
        </ul>
      </div>
    </Transition>
  </header>
</template>
