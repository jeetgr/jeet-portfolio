<script setup lang="ts">
  definePageMeta({ layout: 'admin', middleware: 'admin' })
  useSeoMeta({ title: 'Skills — Admin', robots: 'noindex' })


  const { $client } = useNuxtApp()


  const skills = ref(await $client.admin.skills.list())


  const deleting = ref<number | null>(null)


  const deleteSkill = async (id: number) => {
    if (!confirm('Delete this skill?')) return
    deleting.value = id
    await $client.admin.skills.delete({ id })
    skills.value = skills.value.filter((s) => s.id !== id)
    deleting.value = null
  }


  // group by category for display
  const grouped = computed(() => {
    return skills.value.reduce(
      (acc, skill) => {
        if (!acc[skill.category]) acc[skill.category] = []
        acc[skill.category]?.push(skill)
        return acc
      },
      {} as Record<string, typeof skills.value>,
    )
  })
</script>

<template>
  <div>
    <div class="mb-8 flex items-center justify-between">
      <div>
        <h1 class="font-heading text-2xl font-bold text-white">Skills</h1>
        <p class="mt-1 text-sm text-zinc-500">{{ skills.length }} total</p>
      </div>
      <NuxtLink
        to="/admin/skills/new"
        class="bg-brand hover:bg-brand-dark rounded-lg px-4 py-2 text-sm font-medium text-white transition-colors"
      >
        + Add Skill
      </NuxtLink>
    </div>

    <!-- Grouped by category -->
    <div class="space-y-6">
      <div
        v-for="(categorySkills, category) in grouped"
        :key="category"
        class="overflow-hidden rounded-xl border border-zinc-800"
      >
        <!-- Category header -->
        <div class="border-b border-zinc-800 bg-zinc-900 px-4 py-3">
          <span
            class="text-xs font-semibold tracking-widest text-zinc-500 uppercase"
          >
            {{ category }}
          </span>
          <span class="ml-2 text-xs text-zinc-600">
            {{ categorySkills.length }} skills
          </span>
        </div>

        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-zinc-800">
              <th class="px-4 py-3 text-left font-medium text-zinc-500">
                Skill
              </th>
              <th class="px-4 py-3 text-left font-medium text-zinc-500">
                Icon class
              </th>
              <th class="px-4 py-3 text-left font-medium text-zinc-500">
                Level
              </th>
              <th class="px-4 py-3 text-left font-medium text-zinc-500">
                Order
              </th>
              <th class="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="skill in categorySkills"
              :key="skill.id"
              class="border-b border-zinc-800 transition-colors last:border-0 hover:bg-zinc-900/50"
            >
              <!-- Skill name + icon preview -->
              <td class="px-4 py-3">
                <div class="flex items-center gap-2.5">
                  <i :class="[skill.icon, 'text-xl']" />
                  <span class="font-medium text-white">{{ skill.name }}</span>
                </div>
              </td>
              <td class="px-4 py-3">
                <code
                  class="rounded bg-zinc-900 px-2 py-0.5 font-mono text-xs text-zinc-500"
                >
                  {{ skill.icon }}
                </code>
              </td>
              <td class="px-4 py-3">
                <span
                  :class="
                    skill.level === 'primary'
                      ? 'text-brand bg-brand/10'
                      : 'bg-zinc-800 text-zinc-500'
                  "
                  class="rounded px-2 py-0.5 text-xs font-medium"
                >
                  {{ skill.level }}
                </span>
              </td>
              <td class="px-4 py-3 text-zinc-400">{{ skill.order }}</td>
              <td class="px-4 py-3">
                <div class="flex items-center justify-end gap-2">
                  <NuxtLink
                    :to="`/admin/skills/${skill.id}`"
                    class="rounded-lg border border-zinc-700 px-3 py-1 text-xs text-zinc-400 transition-colors hover:border-zinc-600 hover:text-white"
                  >
                    Edit
                  </NuxtLink>
                  <button
                    :disabled="deleting === skill.id"
                    class="rounded-lg border border-red-900 px-3 py-1 text-xs text-red-500 transition-colors hover:bg-red-950 disabled:opacity-50"
                    @click="deleteSkill(skill.id)"
                  >
                    {{ deleting === skill.id ? '...' : 'Delete' }}
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Empty state -->
      <div
        v-if="skills.length === 0"
        class="rounded-xl border border-zinc-800 px-4 py-8 text-center text-zinc-500"
      >
        No skills yet.
        <NuxtLink to="/admin/skills/new" class="text-brand hover:underline">
          Add one
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
