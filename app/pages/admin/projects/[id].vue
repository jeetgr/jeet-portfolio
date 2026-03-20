<script setup lang="ts">
  import type { ProjectInput } from '~~/server/schemas/project'

  definePageMeta({ layout: 'admin', middleware: 'admin' })


  const { $client } = useNuxtApp()
  const route = useRoute()
  const id = Number(route.params.id)
  const error = ref('')


  const projects = await $client.admin.projects.list()
  const project = projects.find((p) => p.id === id)


  if (!project) {
    throw createError({ statusCode: 404, message: 'Project not found' })
  }


  useSeoMeta({ title: `Edit ${project.title} — Admin`, robots: 'noindex' })


  const handleSubmit = async (values: ProjectInput) => {
    error.value = ''
    try {
      await $client.admin.projects.update({ id, ...values })
      await navigateTo('/admin/projects')
    } catch (e) {
      error.value = 'Failed to update project. Please try again.'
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
      <h1 class="font-heading text-2xl font-bold text-white">Edit Project</h1>
      <p class="mt-1 text-sm text-zinc-500">{{ project.title }}</p>
    </div>

    <div
      v-if="error"
      class="mb-6 rounded-lg border border-red-800 bg-red-950 p-4 text-sm text-red-400"
    >
      {{ error }}
    </div>

    <div class="max-w-2xl">
      <AdminProjectForm :project="project" @submit="handleSubmit" />
    </div>
  </div>
</template>
