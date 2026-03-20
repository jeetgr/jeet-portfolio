<template>
  <div
    class="min-h-screen bg-white transition-colors duration-300 dark:bg-zinc-950"
  >
    <AppNavbar />
    <main>
      <slot />
    </main>
    <AppFooter />
  </div>
</template>
