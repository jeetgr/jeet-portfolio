<script setup lang="ts">
  import type { SkillInput } from '~~/server/schemas/skill'

  definePageMeta({ layout: 'admin', middleware: 'admin' })
  useSeoMeta({ title: 'New Skill — Admin', robots: 'noindex' })


  const { $client } = useNuxtApp()
  const error = ref('')


  const handleSubmit = async (values: SkillInput) => {
    error.value = ''
    try {
      await $client.admin.skills.create(values)
      await navigateTo('/admin/skills')
    } catch {
      error.value = 'Failed to create skill. Please try again.'
    }
  }
</script>

<template>
  <div>
    <div class="mb-8">
      <NuxtLink
        to="/admin/skills"
        class="text-sm text-zinc-500 transition-colors hover:text-white"
      >
        ← Skills
      </NuxtLink>
    </div>

    <div class="mb-8">
      <h1 class="font-heading text-2xl font-bold text-white">New Skill</h1>
    </div>

    <div
      v-if="error"
      class="mb-6 rounded-lg border border-red-800 bg-red-950 p-4 text-sm text-red-400"
    >
      {{ error }}
    </div>

    <div class="max-w-2xl">
      <AdminSkillForm @submit="handleSubmit" />
    </div>
  </div>
</template>
