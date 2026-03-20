<script setup lang="ts">
  import type { ProjectInput } from '~~/server/schemas/project'

  definePageMeta({ layout: 'admin', middleware: 'admin' })
  useSeoMeta({ title: 'New Project — Admin', robots: 'noindex' })


  const { $client } = useNuxtApp()
  const error = ref('')


  const handleSubmit = async (values: ProjectInput) => {
    error.value = ''
    try {
      await $client.admin.projects.create(values)
      await navigateTo('/admin/projects')
    } catch (e) {
      error.value = 'Failed to create project. Please try again.'
    }
  }
</script>

<template>
  <div>
    <div class="mb-8 flex items-center gap-3">
      <NuxtLink
        to="/admin/projects"
        class="text-sm text-zinc-500 transition-colors hover:text-white"
      >
        ← Projects
      </NuxtLink>
    </div>

    <div class="mb-8">
      <h1 class="font-heading text-2xl font-bold text-white">New Project</h1>
    </div>

    <div
      v-if="error"
      class="mb-6 rounded-lg border border-red-800 bg-red-950 p-4 text-sm text-red-400"
    >
      {{ error }}
    </div>

    <div class="max-w-2xl">
      <AdminProjectForm @submit="handleSubmit" />
    </div>
  </div>
</template>
