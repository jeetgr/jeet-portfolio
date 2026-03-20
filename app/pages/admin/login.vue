<script setup lang="ts">
  import { toTypedSchema } from '@vee-validate/valibot'
  import * as v from 'valibot'
  import { useForm } from 'vee-validate'

  import { authClient } from '~/lib/auth-client'

  definePageMeta({
    layout: false,
  })


  useSeoMeta({
    title: 'Admin Login',
    robots: 'noindex',
  })


  const loginSchema = toTypedSchema(
    v.object({
      email: v.pipe(
        v.string(),
        v.nonEmpty('Email is required'),
        v.email('Invalid email address'),
      ),
      password: v.pipe(
        v.string(),
        v.nonEmpty('Password is required'),
        v.minLength(8, 'Password must be at least 8 characters'),
      ),
    }),
  )


  const { defineField, handleSubmit, errors, isSubmitting } = useForm({
    validationSchema: loginSchema,
  })


  const [email, emailAttrs] = defineField('email')
  const [password, passwordAttrs] = defineField('password')


  const serverError = ref('')


  const handleLogin = handleSubmit(async (values) => {
    serverError.value = ''

    const { error } = await authClient.signIn.email({
      email: values.email,
      password: values.password,
    })

    if (error) {
      serverError.value = error.message ?? 'Invalid credentials'
      return
    }

    await navigateTo('/admin')
  })
</script>

<template>
  <div class="flex min-h-screen items-center justify-center bg-zinc-950 px-6">
    <div class="w-full max-w-sm">
      <!-- Logo -->
      <div class="mb-8 text-center">
        <h1 class="font-heading text-2xl font-bold text-white">Admin Panel</h1>
        <p class="mt-1 text-sm text-zinc-500">@jeetgr — content management</p>
      </div>

      <!-- Form -->
      <form class="space-y-4" @submit="handleLogin">
        <!-- Server error -->
        <div
          v-if="serverError"
          class="rounded-lg border border-red-800 bg-red-950 p-3 text-sm text-red-400"
        >
          {{ serverError }}
        </div>

        <!-- Email -->
        <div>
          <label
            for="email"
            class="mb-1.5 block text-sm font-medium text-zinc-400"
          >
            Email
          </label>
          <input
            id="email"
            v-model="email"
            v-bind="emailAttrs"
            type="email"
            placeholder="your@email.com"
            :disabled="isSubmitting"
            :class="[
              'focus:ring-brand/50 focus:border-brand w-full rounded-lg border bg-zinc-900 px-4 py-2.5 text-white placeholder-zinc-600 transition focus:ring-2 focus:outline-none disabled:opacity-50',
              errors.email ? 'border-red-600' : 'border-zinc-800',
            ]"
          />
          <VeeErrorMessage name="email" class="mt-1.5 text-xs text-red-400" />
        </div>

        <!-- Password -->
        <div>
          <label
            for="password"
            class="mb-1.5 block text-sm font-medium text-zinc-400"
          >
            Password
          </label>
          <input
            id="password"
            v-model="password"
            v-bind="passwordAttrs"
            type="password"
            placeholder="••••••••"
            :disabled="isSubmitting"
            :class="[
              'focus:ring-brand/50 focus:border-brand w-full rounded-lg border bg-zinc-900 px-4 py-2.5 text-white placeholder-zinc-600 transition focus:ring-2 focus:outline-none disabled:opacity-50',
              errors.password ? 'border-red-600' : 'border-zinc-800',
            ]"
          />
          <VeeErrorMessage
            name="password"
            class="mt-1.5 text-xs text-red-400"
          />
        </div>

        <!-- Submit -->
        <button
          type="submit"
          :disabled="isSubmitting"
          class="bg-brand hover:bg-brand-dark flex w-full items-center justify-center gap-2 rounded-lg px-6 py-3 font-medium text-white transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50"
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
          {{ isSubmitting ? 'Signing in...' : 'Sign in' }}
        </button>
      </form>
    </div>
  </div>
</template>
