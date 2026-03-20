<script setup lang="ts">
  import { toTypedSchema } from '@vee-validate/valibot'
  import { useForm } from 'vee-validate'

  import type { Skill } from '#server/db/schema'
  import { SkillSchema, type SkillInput } from '#server/schemas/skill'

  const { skill } = defineProps<{
    skill?: Skill
  }>()


  const emit = defineEmits<{
    submit: [values: SkillInput]
  }>()


  const isEditing = computed(() => !!skill)


  const categories = [
    'Frontend',
    'Backend',
    'Databases',
    'DevOps & Tools',
  ] as const
  const levels = ['primary', 'secondary'] as const


  const { defineField, handleSubmit, errors, isSubmitting } = useForm({
    validationSchema: toTypedSchema(SkillSchema),
    // @ts-expect-error
    initialValues: skill
      ? { ...skill }
      : {
          name: '',
          icon: '',
          category: 'Frontend' as const,
          level: 'primary' as const,
          order: 0,
        },
  })


  const [name, nameAttrs] = defineField('name')
  const [icon, iconAttrs] = defineField('icon')
  const [category, categoryAttrs] = defineField('category')
  const [level, levelAttrs] = defineField('level')
  const [order, orderAttrs] = defineField('order')


  const onSubmit = handleSubmit((values) => {
    emit('submit', values)
  })
</script>

<template>
  <form class="space-y-6" @submit="onSubmit">
    <div class="grid grid-cols-1 gap-6 sm:grid-cols-2">
      <!-- Name -->
      <div>
        <label class="mb-1.5 block text-sm font-medium text-zinc-400"
          >Name</label
        >
        <input
          v-model="name"
          v-bind="nameAttrs"
          type="text"
          placeholder="e.g. React"
          class="focus:ring-brand/50 focus:border-brand w-full rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-white placeholder-zinc-600 transition focus:ring-2 focus:outline-none"
          :class="{ 'border-red-600': errors.name }"
        />
        <VeeErrorMessage name="name" class="mt-1.5 text-xs text-red-400" />
      </div>

      <!-- Icon -->
      <div>
        <label class="mb-1.5 block text-sm font-medium text-zinc-400">
          Devicon class
          <a
            href="https://devicon.dev"
            target="_blank"
            rel="noopener noreferrer"
            class="text-brand ml-1 text-xs font-normal hover:underline"
          >
            browse icons ↗
          </a>
        </label>
        <div class="flex items-center gap-3">
          <input
            v-model="icon"
            v-bind="iconAttrs"
            type="text"
            placeholder="e.g. devicon-react-original colored"
            class="focus:ring-brand/50 focus:border-brand flex-1 rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-white placeholder-zinc-600 transition focus:ring-2 focus:outline-none"
            :class="{ 'border-red-600': errors.icon }"
          />
          <!-- Live preview -->
          <div
            class="flex size-10 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900"
          >
            <i v-if="icon" :class="[icon, 'text-2xl']" />
            <span v-else class="text-xs text-zinc-700">?</span>
          </div>
        </div>
        <VeeErrorMessage name="icon" class="mt-1.5 text-xs text-red-400" />
        <p class="mt-1.5 text-xs text-zinc-600">Preview updates as you type</p>
      </div>

      <!-- Category -->
      <div>
        <label class="mb-1.5 block text-sm font-medium text-zinc-400"
          >Category</label
        >
        <select
          v-model="category"
          v-bind="categoryAttrs"
          class="focus:ring-brand/50 focus:border-brand w-full rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-white transition focus:ring-2 focus:outline-none"
          :class="{ 'border-red-600': errors.category }"
        >
          <option v-for="cat in categories" :key="cat" :value="cat">
            {{ cat }}
          </option>
        </select>
        <VeeErrorMessage name="category" class="mt-1.5 text-xs text-red-400" />
      </div>

      <!-- Level -->
      <div>
        <label class="mb-1.5 block text-sm font-medium text-zinc-400"
          >Level</label
        >
        <select
          v-model="level"
          v-bind="levelAttrs"
          class="focus:ring-brand/50 focus:border-brand w-full rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-white transition focus:ring-2 focus:outline-none"
          :class="{ 'border-red-600': errors.level }"
        >
          <option v-for="l in levels" :key="l" :value="l">
            {{
              l === 'primary'
                ? 'Primary — shown prominently'
                : 'Secondary — shown smaller'
            }}
          </option>
        </select>
        <VeeErrorMessage name="level" class="mt-1.5 text-xs text-red-400" />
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

      <!-- Live preview card -->
      <div>
        <label class="mb-1.5 block text-sm font-medium text-zinc-400"
          >Preview</label
        >
        <div
          class="inline-flex items-center gap-2.5 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2.5"
        >
          <i v-if="icon" :class="[icon, 'text-xl']" />
          <div v-else class="size-5 rounded bg-zinc-700" />
          <span class="text-sm font-medium text-zinc-300">
            {{ name || 'Skill name' }}
          </span>
        </div>
        <p class="mt-1.5 text-xs text-zinc-600">
          How it appears on your portfolio
        </p>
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
          isSubmitting ? 'Saving...' : isEditing ? 'Save changes' : 'Add skill'
        }}
      </button>
      <NuxtLink
        to="/admin/skills"
        class="rounded-lg border border-zinc-700 px-6 py-2.5 text-sm font-medium text-zinc-400 transition-colors hover:text-white"
      >
        Cancel
      </NuxtLink>
    </div>
  </form>
</template>
