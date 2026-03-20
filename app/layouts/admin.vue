<script setup lang="ts">
  import { authClient } from '~/lib/auth-client'

  const session = authClient.useSession()


  const navLinks = [
    { label: 'Dashboard', to: '/admin', icon: '▪' },
    { label: 'Projects', to: '/admin/projects', icon: '▪' },
    { label: 'Skills', to: '/admin/skills', icon: '▪' },
    { label: 'Experience', to: '/admin/experience', icon: '▪' },
  ]


  const handleSignOut = async () => {
    await authClient.signOut()
    await navigateTo('/admin/login')
  }
</script>

<template>
  <div class="flex min-h-screen bg-zinc-950">
    <!-- Sidebar -->
    <aside class="flex w-60 shrink-0 flex-col border-r border-zinc-800">
      <!-- Logo -->
      <div class="flex h-16 items-center border-b border-zinc-800 px-6">
        <NuxtLink
          to="/"
          class="hover:text-brand dark:hover:text-brand font-mono text-sm font-medium text-zinc-900 transition-colors dark:text-white"
        >
          <span class="text-brand">@</span>jeetgr
        </NuxtLink>
        <span
          class="bg-brand/20 text-brand ml-2 rounded px-1.5 py-0.5 text-xs font-medium"
        >
          admin
        </span>
      </div>

      <!-- Nav links -->
      <nav class="flex-1 space-y-1 p-4">
        <NuxtLink
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          class="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors"
          :class="
            $route.path === link.to
              ? 'bg-brand/10 text-brand'
              : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
          "
        >
          {{ link.label }}
        </NuxtLink>
      </nav>

      <!-- User + sign out -->
      <div class="border-t border-zinc-800 p-4">
        <div class="mb-3 flex items-center gap-3">
          <div
            class="bg-brand/20 text-brand flex size-8 items-center justify-center rounded-full text-sm font-bold"
          >
            {{ session.data?.user.name.charAt(0) ?? 'J' }}
          </div>
          <div class="min-w-0 flex-1">
            <p class="truncate text-sm font-medium text-white">
              {{ session.data?.user.name }}
            </p>
            <p class="truncate text-xs text-zinc-500">
              {{ session.data?.user.email }}
            </p>
          </div>
        </div>
        <button
          class="w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white"
          @click="handleSignOut"
        >
          Sign out
        </button>
      </div>
    </aside>

    <!-- Main content -->
    <main class="flex min-w-0 flex-1 flex-col">
      <div class="flex-1 overflow-auto p-8">
        <slot />
      </div>
    </main>
  </div>
</template>
