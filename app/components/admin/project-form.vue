<script setup lang="ts">
  import { toTypedSchema } from '@vee-validate/valibot'
  import { useForm } from 'vee-validate'
  import type { Project } from '~~/server/db/schema'
  import { ProjectSchema, type ProjectInput } from '~~/server/schemas/project'

  const { project } = defineProps<{
    project?: Project
  }>()


  const emit = defineEmits<{
    submit: [values: ProjectInput]
  }>()


  const isEditing = computed(() => !!project)


  const { defineField, handleSubmit, errors, isSubmitting } = useForm({
    validationSchema: toTypedSchema(ProjectSchema),
    initialValues: project
      ? {
          ...project,
          tags: JSON.parse(project.tags) as string[],
        }
      : {
          title: '',
          description: '',
          longDescription: '',
          tags: [],
          github: '',
          live: '',
          featured: false,
          order: 0,
        },
  })


  const [title, titleAttrs] = defineField('title')
  const [description, descriptionAttrs] = defineField('description')
  const [longDescription, longDescriptionAttrs] = defineField('longDescription')
  const [github, githubAttrs] = defineField('github')
  const [live, liveAttrs] = defineField('live')
  const [featured, featuredAttrs] = defineField('featured')
  const [order, orderAttrs] = defineField('order')
  const [tags] = defineField('tags')


  // Tags input helper
  const tagInput = ref('')
  const addTag = () => {
    const val = tagInput.value.trim()
    if (val && !tags.value?.includes(val)) {
      tags.value = [...(tags.value ?? []), val]
    }
    tagInput.value = ''
  }
  const removeTag = (tag: string) => {
    tags.value = tags.value?.filter((t: string) => t !== tag)
  }


  const onSubmit = handleSubmit((values) => {
    emit('submit', values)
  })
</script>

<template>
  <form class="space-y-6" @submit="onSubmit">
    <div class="grid grid-cols-1 gap-6 sm:grid-cols-2">
      <!-- Title -->
      <div class="sm:col-span-2">
        <label class="mb-1.5 block text-sm font-medium text-zinc-400"
          >Title</label
        >
        <input
          v-model="title"
          v-bind="titleAttrs"
          type="text"
          placeholder="Project title"
          class="focus:ring-brand/50 focus:border-brand w-full rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-white placeholder-zinc-600 transition focus:ring-2 focus:outline-none"
          :class="{ 'border-red-600': errors.title }"
        />
        <VeeErrorMessage name="title" class="mt-1.5 text-xs text-red-400" />
      </div>

      <!-- Description -->
      <div class="sm:col-span-2">
        <label class="mb-1.5 block text-sm font-medium text-zinc-400"
          >Short description</label
        >
        <input
          v-model="description"
          v-bind="descriptionAttrs"
          type="text"
          placeholder="One line summary"
          class="focus:ring-brand/50 focus:border-brand w-full rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-white placeholder-zinc-600 transition focus:ring-2 focus:outline-none"
          :class="{ 'border-red-600': errors.description }"
        />
        <VeeErrorMessage
          name="description"
          class="mt-1.5 text-xs text-red-400"
        />
      </div>

      <!-- Long description -->
      <div class="sm:col-span-2">
        <label class="mb-1.5 block text-sm font-medium text-zinc-400"
          >Full description</label
        >
        <textarea
          v-model="longDescription"
          v-bind="longDescriptionAttrs"
          rows="4"
          placeholder="Detailed project description..."
          class="focus:ring-brand/50 focus:border-brand w-full resize-none rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-white placeholder-zinc-600 transition focus:ring-2 focus:outline-none"
          :class="{ 'border-red-600': errors.longDescription }"
        />
        <VeeErrorMessage
          name="longDescription"
          class="mt-1.5 text-xs text-red-400"
        />
      </div>

      <!-- Tags -->
      <div class="sm:col-span-2">
        <label class="mb-1.5 block text-sm font-medium text-zinc-400"
          >Tags</label
        >
        <div class="mb-2 flex flex-wrap gap-2">
          <span
            v-for="tag in tags"
            :key="tag"
            class="flex items-center gap-1.5 rounded-lg bg-zinc-800 px-2.5 py-1 text-xs text-zinc-300"
          >
            {{ tag }}
            <button
              type="button"
              class="text-zinc-500 transition-colors hover:text-red-400"
              @click="removeTag(tag)"
            >
              ✕
            </button>
          </span>
        </div>
        <div class="flex gap-2">
          <input
            v-model="tagInput"
            type="text"
            placeholder="Add a tag..."
            class="focus:ring-brand/50 focus:border-brand flex-1 rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-white placeholder-zinc-600 transition focus:ring-2 focus:outline-none"
            @keydown.enter.prevent="addTag"
          />
          <button
            type="button"
            class="rounded-lg border border-zinc-700 px-4 py-2 text-sm text-zinc-400 transition-colors hover:border-zinc-600 hover:text-white"
            @click="addTag"
          >
            Add
          </button>
        </div>
      </div>

      <!-- GitHub -->
      <div>
        <label class="mb-1.5 block text-sm font-medium text-zinc-400"
          >GitHub URL</label
        >
        <input
          v-model="github"
          v-bind="githubAttrs"
          type="url"
          placeholder="https://github.com/..."
          class="focus:ring-brand/50 focus:border-brand w-full rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-white placeholder-zinc-600 transition focus:ring-2 focus:outline-none"
          :class="{ 'border-red-600': errors.github }"
        />
        <VeeErrorMessage name="github" class="mt-1.5 text-xs text-red-400" />
      </div>

      <!-- Live -->
      <div>
        <label class="mb-1.5 block text-sm font-medium text-zinc-400"
          >Live URL</label
        >
        <input
          v-model="live"
          v-bind="liveAttrs"
          type="url"
          placeholder="https://..."
          class="focus:ring-brand/50 focus:border-brand w-full rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-white placeholder-zinc-600 transition focus:ring-2 focus:outline-none"
          :class="{ 'border-red-600': errors.live }"
        />
        <VeeErrorMessage name="live" class="mt-1.5 text-xs text-red-400" />
      </div>

      <!-- Order -->
      <div>
        <label class="mb-1.5 block text-sm font-medium text-zinc-400"
          >Order</label
        >
        <input
          v-model="order"
          v-bind="orderAttrs"
          type="number"
          class="focus:ring-brand/50 focus:border-brand w-full rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-white transition focus:ring-2 focus:outline-none"
        />
      </div>

      <!-- Featured toggle -->
      <div class="flex items-center gap-3 pt-6">
        <input
          id="featured"
          v-model="featured"
          v-bind="featuredAttrs"
          type="checkbox"
          class="text-brand focus:ring-brand/50 size-4 rounded border-zinc-700 bg-zinc-900"
        />
        <label
          for="featured"
          class="cursor-pointer text-sm font-medium text-zinc-400"
        >
          Featured project
        </label>
      </div>
    </div>

    <!-- Actions -->
    <div class="flex items-center gap-3 border-t border-zinc-800 pt-2">
      <button
        type="submit"
        :disabled="isSubmitting"
        class="bg-brand hover:bg-brand-dark flex items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-medium text-white transition-colors disabled:cursor-not-allowed disabled:opacity-50"
      >
        <svg
          v-if="isSubmitting"
          class="size-4 animate-spin"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            class="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            stroke-width="4"
          />
          <path
            class="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
          />
        </svg>
        {{
          isSubmitting
            ? 'Saving...'
            : isEditing
              ? 'Save changes'
              : 'Create project'
        }}
      </button>
      <NuxtLink
        to="/admin/projects"
        class="rounded-lg border border-zinc-700 px-6 py-2.5 text-sm font-medium text-zinc-400 transition-colors hover:text-white"
      >
        Cancel
      </NuxtLink>
    </div>
  </form>
</template>
