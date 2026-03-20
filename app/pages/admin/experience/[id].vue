<script setup lang="ts">
  import type { ExperienceInput } from '#server/schemas/experience'

  definePageMeta({ layout: 'admin', middleware: 'admin' })


  const { $client } = useNuxtApp()
  const route = useRoute()
  const id = Number(route.params.id)
  const error = ref('')


  const experiences = await $client.admin.experience.list()
  const experience = experiences.find((e) => e.id === id)


  if (!experience) {
    throw createError({ statusCode: 404, message: 'Experience not found' })
  }


  useSeoMeta({ title: `Edit ${experience.role} — Admin`, robots: 'noindex' })


  const handleSubmit = async (values: ExperienceInput) => {
    error.value = ''
    try {
      await $client.admin.experience.update({ id, ...values })
      await navigateTo('/admin/experience')
    } catch {
      error.value = 'Failed to update experience. Please try again.'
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
      <h1 class="font-heading text-2xl font-bold text-white">
        Edit Experience
      </h1>
      <p class="mt-1 text-sm text-zinc-500">
        {{ experience.role }} · {{ experience.company }}
      </p>
    </div>

    <div
      v-if="error"
      class="mb-6 rounded-lg border border-red-800 bg-red-950 p-4 text-sm text-red-400"
    >
      {{ error }}
    </div>

    <div class="max-w-2xl">
      <AdminExperienceForm :experience="experience" @submit="handleSubmit" />
    </div>
  </div>
</template>
