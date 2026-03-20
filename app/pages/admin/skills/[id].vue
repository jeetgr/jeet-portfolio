<script setup lang="ts">
  import type { SkillInput } from '~~/server/schemas/skill'

  definePageMeta({ layout: 'admin', middleware: 'admin' })


  const { $client } = useNuxtApp()
  const route = useRoute()
  const id = Number(route.params.id)
  const error = ref('')


  const skills = await $client.admin.skills.list()
  const skill = skills.find((s) => s.id === id)


  if (!skill) {
    throw createError({ statusCode: 404, message: 'Skill not found' })
  }


  useSeoMeta({ title: `Edit ${skill.name} — Admin`, robots: 'noindex' })


  const handleSubmit = async (values: SkillInput) => {
    error.value = ''
    try {
      await $client.admin.skills.update({ id, ...values })
      await navigateTo('/admin/skills')
    } catch {
      error.value = 'Failed to update skill. Please try again.'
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
      <div class="flex items-center gap-3">
        <i :class="[skill.icon, 'text-3xl']" />
        <div>
          <h1 class="font-heading text-2xl font-bold text-white">Edit Skill</h1>
          <p class="text-sm text-zinc-500">
            {{ skill.name }} · {{ skill.category }}
          </p>
        </div>
      </div>
    </div>

    <div
      v-if="error"
      class="mb-6 rounded-lg border border-red-800 bg-red-950 p-4 text-sm text-red-400"
    >
      {{ error }}
    </div>

    <div class="max-w-2xl">
      <AdminSkillForm :skill="skill" @submit="handleSubmit" />
    </div>
  </div>
</template>
