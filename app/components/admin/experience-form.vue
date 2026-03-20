<script setup lang="ts">
  import { toTypedSchema } from '@vee-validate/valibot'
  import { useForm } from 'vee-validate'

  import type { Experience } from '#server/db/schema'
  import {
    ExperienceSchema,
    type ExperienceInput,
  } from '#server/schemas/experience'

  const { experience } = defineProps<{
    experience?: Experience
  }>()


  const emit = defineEmits<{
    submit: [values: ExperienceInput]
  }>()


  const isEditing = computed(() => !!experience)


  const { defineField, handleSubmit, errors, isSubmitting } = useForm({
    validationSchema: toTypedSchema(ExperienceSchema),
    initialValues: experience
      ? { ...experience }
      : {
          role: '',
          company: '',
          location: '',
          startDate: '',
          endDate: '',
          order: 0,
        },
  })


  const [role, roleAttrs] = defineField('role')
  const [company, companyAttrs] = defineField('company')
  const [location, locationAttrs] = defineField('location')
  const [startDate, startDateAttrs] = defineField('startDate')
  const [endDate, endDateAttrs] = defineField('endDate')
  const [order, orderAttrs] = defineField('order')


  const onSubmit = handleSubmit((values) => {
    // convert empty endDate string to undefined — means "Present"
    emit('submit', {
      ...values,
      endDate: values.endDate?.trim() || null,
    })
  })
</script>

<template>
  <form class="space-y-6" @submit="onSubmit">
    <div class="grid grid-cols-1 gap-6 sm:grid-cols-2">
      <!-- Role -->
      <div class="sm:col-span-2">
        <label class="mb-1.5 block text-sm font-medium text-zinc-400"
          >Role</label
        >
        <input
          v-model="role"
          v-bind="roleAttrs"
          type="text"
          placeholder="e.g. Full Stack Developer"
          class="focus:ring-brand/50 focus:border-brand w-full rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-white placeholder-zinc-600 transition focus:ring-2 focus:outline-none"
          :class="{ 'border-red-600': errors.role }"
        />
        <VeeErrorMessage name="role" class="mt-1.5 text-xs text-red-400" />
      </div>

      <!-- Company -->
      <div>
        <label class="mb-1.5 block text-sm font-medium text-zinc-400"
          >Company</label
        >
        <input
          v-model="company"
          v-bind="companyAttrs"
          type="text"
          placeholder="e.g. Zanthium Technosoft"
          class="focus:ring-brand/50 focus:border-brand w-full rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-white placeholder-zinc-600 transition focus:ring-2 focus:outline-none"
          :class="{ 'border-red-600': errors.company }"
        />
        <VeeErrorMessage name="company" class="mt-1.5 text-xs text-red-400" />
      </div>

      <!-- Location -->
      <div>
        <label class="mb-1.5 block text-sm font-medium text-zinc-400"
          >Location</label
        >
        <input
          v-model="location"
          v-bind="locationAttrs"
          type="text"
          placeholder="e.g. Rudrapur, Uttarakhand"
          class="focus:ring-brand/50 focus:border-brand w-full rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-white placeholder-zinc-600 transition focus:ring-2 focus:outline-none"
          :class="{ 'border-red-600': errors.location }"
        />
        <VeeErrorMessage name="location" class="mt-1.5 text-xs text-red-400" />
      </div>

      <!-- Start date -->
      <div>
        <label class="mb-1.5 block text-sm font-medium text-zinc-400"
          >Start date</label
        >
        <input
          v-model="startDate"
          v-bind="startDateAttrs"
          type="text"
          placeholder="e.g. Jul 2024"
          class="focus:ring-brand/50 focus:border-brand w-full rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-white placeholder-zinc-600 transition focus:ring-2 focus:outline-none"
          :class="{ 'border-red-600': errors.startDate }"
        />
        <VeeErrorMessage name="startDate" class="mt-1.5 text-xs text-red-400" />
      </div>

      <!-- End date -->
      <div>
        <label class="mb-1.5 block text-sm font-medium text-zinc-400">
          End date
          <span class="ml-1 font-normal text-zinc-600"
            >(leave empty for Present)</span
          >
        </label>
        <input
          v-model="endDate"
          v-bind="endDateAttrs"
          type="text"
          placeholder="e.g. Oct 2024"
          class="focus:ring-brand/50 focus:border-brand w-full rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-white placeholder-zinc-600 transition focus:ring-2 focus:outline-none"
        />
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
              : 'Add experience'
        }}
      </button>
      <NuxtLink
        to="/admin/experience"
        class="rounded-lg border border-zinc-700 px-6 py-2.5 text-sm font-medium text-zinc-400 transition-colors hover:text-white"
      >
        Cancel
      </NuxtLink>
    </div>
  </form>
</template>
