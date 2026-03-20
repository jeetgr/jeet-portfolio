<script setup lang="ts">
  definePageMeta({ layout: 'admin', middleware: 'admin' })
  useSeoMeta({ title: 'Admin Dashboard', robots: 'noindex' })


  const { $client } = useNuxtApp()


  const [projects, skills, experience] = await Promise.all([
    $client.admin.projects.list(),
    $client.admin.skills.list(),
    $client.admin.experience.list(),
  ])


  const stats = [
    { label: 'Projects', value: projects.length, to: '/admin/projects' },
    { label: 'Skills', value: skills.length, to: '/admin/skills' },
    { label: 'Experience', value: experience.length, to: '/admin/experience' },
  ]
</script>

<template>
  <div>
    <div class="mb-8">
      <h1 class="font-heading text-2xl font-bold text-white">Dashboard</h1>
      <p class="mt-1 text-sm text-zinc-500">Manage your portfolio content</p>
    </div>

    <!-- Stats -->
    <div class="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
      <NuxtLink
        v-for="stat in stats"
        :key="stat.label"
        :to="stat.to"
        class="hover:border-brand/40 group rounded-xl border border-zinc-800 bg-zinc-900 p-6 transition-colors"
      >
        <div
          class="font-heading group-hover:text-brand text-3xl font-bold text-white transition-colors"
        >
          {{ stat.value }}
        </div>
        <div class="mt-1 text-sm text-zinc-500">
          {{ stat.label }}
        </div>
      </NuxtLink>
    </div>

    <!-- Quick links -->
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <NuxtLink
        v-for="stat in stats"
        :key="stat.label"
        :to="`${stat.to}/new`"
        class="hover:border-brand/40 hover:text-brand flex items-center justify-center gap-2 rounded-xl border border-dashed border-zinc-800 p-4 text-sm font-medium text-zinc-500 transition-colors"
      >
        + Add {{ stat.label.slice(0, -1) }}
      </NuxtLink>
    </div>
  </div>
</template>
