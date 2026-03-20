<script setup lang="ts">
  definePageMeta({ layout: 'admin', middleware: 'admin' })
  useSeoMeta({ title: 'Projects — Admin', robots: 'noindex' })


  const { $client } = useNuxtApp()


  const projects = ref(await $client.admin.projects.list())


  const deleting = ref<number | null>(null)


  const deleteProject = async (id: number) => {
    if (!confirm('Delete this project?')) return
    deleting.value = id
    await $client.admin.projects.delete({ id })
    projects.value = projects.value.filter((p) => p.id !== id)
    deleting.value = null
  }
</script>

<template>
  <div>
    <div class="mb-8 flex items-center justify-between">
      <div>
        <h1 class="font-heading text-2xl font-bold text-white">Projects</h1>
        <p class="mt-1 text-sm text-zinc-500">{{ projects.length }} total</p>
      </div>
      <NuxtLink
        to="/admin/projects/new"
        class="bg-brand hover:bg-brand-dark rounded-lg px-4 py-2 text-sm font-medium text-white transition-colors"
      >
        + Add Project
      </NuxtLink>
    </div>

    <!-- Table -->
    <div class="overflow-hidden rounded-xl border border-zinc-800">
      <table class="w-full text-sm">
        <thead>
          <tr class="border-b border-zinc-800 bg-zinc-900">
            <th class="px-4 py-3 text-left font-medium text-zinc-500">Title</th>
            <th class="px-4 py-3 text-left font-medium text-zinc-500">Tags</th>
            <th class="px-4 py-3 text-left font-medium text-zinc-500">
              Featured
            </th>
            <th class="px-4 py-3 text-left font-medium text-zinc-500">Order</th>
            <th class="px-4 py-3" />
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="project in projects"
            :key="project.id"
            class="border-b border-zinc-800 transition-colors last:border-0 hover:bg-zinc-900/50"
          >
            <td class="px-4 py-3 font-medium text-white">
              {{ project.title }}
            </td>
            <td class="px-4 py-3">
              <div class="flex flex-wrap gap-1.5">
                <span
                  v-for="tag in JSON.parse(project.tags)"
                  :key="tag"
                  class="rounded bg-zinc-800 px-2 py-0.5 text-xs text-zinc-400"
                >
                  {{ tag }}
                </span>
              </div>
            </td>
            <td class="px-4 py-3">
              <span
                :class="
                  project.featured
                    ? 'bg-green-400/10 text-green-400'
                    : 'bg-zinc-800 text-zinc-500'
                "
                class="rounded px-2 py-0.5 text-xs font-medium"
              >
                {{ project.featured ? 'Yes' : 'No' }}
              </span>
            </td>
            <td class="px-4 py-3 text-zinc-400">{{ project.order }}</td>
            <td class="px-4 py-3">
              <div class="flex items-center justify-end gap-2">
                <NuxtLink
                  :to="`/admin/projects/${project.id}`"
                  class="rounded-lg border border-zinc-700 px-3 py-1 text-xs text-zinc-400 transition-colors hover:border-zinc-600 hover:text-white"
                >
                  Edit
                </NuxtLink>
                <button
                  :disabled="deleting === project.id"
                  class="rounded-lg border border-red-900 px-3 py-1 text-xs text-red-500 transition-colors hover:bg-red-950 disabled:opacity-50"
                  @click="deleteProject(project.id)"
                >
                  {{ deleting === project.id ? '...' : 'Delete' }}
                </button>
              </div>
            </td>
          </tr>
          <tr v-if="projects.length === 0">
            <td colspan="5" class="px-4 py-8 text-center text-zinc-500">
              No projects yet.
              <NuxtLink
                to="/admin/projects/new"
                class="text-brand hover:underline"
                >Add one</NuxtLink
              >
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
