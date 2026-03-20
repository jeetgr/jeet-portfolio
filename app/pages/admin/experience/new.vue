<script setup lang="ts">
  import type { ExperienceInput } from '#server/schemas/experience'

  definePageMeta({ layout: 'admin', middleware: 'admin' })
  useSeoMeta({ title: 'New Experience — Admin', robots: 'noindex' })


  const { $client } = useNuxtApp()
  const error = ref('')


  const handleSubmit = async (values: ExperienceInput) => {
    error.value = ''
    try {
      await $client.admin.experience.create(values)
      await navigateTo('/admin/experience')
    } catch {
      error.value = 'Failed to create experience. Please try again.'
    }
  }
</script>

<template>
  <div>
    <div class="mb-8">
      <NuxtLink
        to="/admin/experience"
        class="text-sm text-zinc-500 transition-colors hover:text-white"
      >
        ← Experience
      </NuxtLink>
    </div>

    <div class="mb-8">
      <h1 class="font-heading text-2xl font-bold text-white">New Experience</h1>
    </div>

    <div
      v-if="error"
      class="mb-6 rounded-lg border border-red-800 bg-red-950 p-4 text-sm text-red-400"
    >
      {{ error }}
    </div>

    <div class="max-w-2xl">
      <AdminExperienceForm @submit="handleSubmit" />
    </div>
  </div>
</template>
