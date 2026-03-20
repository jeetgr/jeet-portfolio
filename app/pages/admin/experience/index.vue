<script setup lang="ts">
  definePageMeta({ layout: 'admin', middleware: 'admin' })
  useSeoMeta({ title: 'Experience — Admin', robots: 'noindex' })


  const { $client } = useNuxtApp()


  const experiences = ref(await $client.admin.experience.list())


  const deleting = ref<number | null>(null)


  const deleteExperience = async (id: number) => {
    if (!confirm('Delete this experience?')) return
    deleting.value = id
    await $client.admin.experience.delete({ id })
    experiences.value = experiences.value.filter((e) => e.id !== id)
    deleting.value = null
  }
</script>

<template>
  <div>
    <div class="mb-8 flex items-center justify-between">
      <div>
        <h1 class="font-heading text-2xl font-bold text-white">Experience</h1>
        <p class="mt-1 text-sm text-zinc-500">{{ experiences.length }} total</p>
      </div>
      <NuxtLink
        to="/admin/experience/new"
        class="bg-brand hover:bg-brand-dark rounded-lg px-4 py-2 text-sm font-medium text-white transition-colors"
      >
        + Add Experience
      </NuxtLink>
    </div>

    <div class="overflow-hidden rounded-xl border border-zinc-800">
      <table class="w-full text-sm">
        <thead>
          <tr class="border-b border-zinc-800 bg-zinc-900">
            <th class="px-4 py-3 text-left font-medium text-zinc-500">Role</th>
            <th class="px-4 py-3 text-left font-medium text-zinc-500">
              Company
            </th>
            <th class="px-4 py-3 text-left font-medium text-zinc-500">
              Period
            </th>
            <th class="px-4 py-3 text-left font-medium text-zinc-500">Order</th>
            <th class="px-4 py-3" />
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="exp in experiences"
            :key="exp.id"
            class="border-b border-zinc-800 transition-colors last:border-0 hover:bg-zinc-900/50"
          >
            <td class="px-4 py-3 font-medium text-white">{{ exp.role }}</td>
            <td class="px-4 py-3 text-zinc-400">
              {{ exp.company }}
              <span class="ml-1 text-xs text-zinc-600"
                >· {{ exp.location }}</span
              >
            </td>
            <td class="px-4 py-3 text-zinc-400">
              {{ exp.startDate }} — {{ exp.endDate ?? 'Present' }}
            </td>
            <td class="px-4 py-3 text-zinc-400">{{ exp.order }}</td>
            <td class="px-4 py-3">
              <div class="flex items-center justify-end gap-2">
                <NuxtLink
                  :to="`/admin/experience/${exp.id}`"
                  class="rounded-lg border border-zinc-700 px-3 py-1 text-xs text-zinc-400 transition-colors hover:border-zinc-600 hover:text-white"
                >
                  Edit
                </NuxtLink>
                <button
                  :disabled="deleting === exp.id"
                  class="rounded-lg border border-red-900 px-3 py-1 text-xs text-red-500 transition-colors hover:bg-red-950 disabled:opacity-50"
                  @click="deleteExperience(exp.id)"
                >
                  {{ deleting === exp.id ? '...' : 'Delete' }}
                </button>
              </div>
            </td>
          </tr>
          <tr v-if="experiences.length === 0">
            <td colspan="5" class="px-4 py-8 text-center text-zinc-500">
              No experience yet.
              <NuxtLink
                to="/admin/experience/new"
                class="text-brand hover:underline"
              >
                Add one
              </NuxtLink>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
