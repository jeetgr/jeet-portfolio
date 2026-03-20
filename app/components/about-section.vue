<script setup lang="ts">
  import { about } from '~/data/about'
</script>

<template>
  <section id="about" class="section-divider py-24">
    <div class="mx-auto max-w-5xl px-6">
      <!-- Section header -->
      <div v-motion-fade-up :duration="600" class="mb-16">
        <span class="text-brand text-sm font-medium tracking-widest uppercase">
          About
        </span>
        <h2
          class="mt-2 text-3xl font-bold text-zinc-900 sm:text-4xl dark:text-white"
        >
          Who I Am
        </h2>
      </div>

      <div class="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <!-- Left — avatar + stats -->
        <div
          v-motion-fade-left
          :duration="600"
          class="flex flex-col items-center gap-8 lg:col-span-4 lg:items-start"
        >
          <!-- Avatar -->
          <div class="relative">
            <div
              class="from-brand/20 to-brand/5 border-brand/20 flex size-40 items-center justify-center rounded-2xl border bg-linear-to-br"
            >
              <span class="font-heading text-brand text-5xl font-bold">JG</span>
            </div>
            <!-- Online indicator -->
            <div
              class="absolute -right-2 -bottom-2 flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-2.5 py-1 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
            >
              <span class="size-2 animate-pulse rounded-full bg-green-500" />
              <span
                class="text-xs font-medium text-zinc-600 dark:text-zinc-400"
              >
                Available
              </span>
            </div>
          </div>

          <!-- Quick info -->
          <div class="w-full space-y-3">
            <div
              class="flex items-center gap-3 text-sm text-zinc-600 dark:text-zinc-400"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="text-brand size-4 shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              {{ about.location }}
            </div>
            <div
              class="flex items-center gap-3 text-sm text-zinc-600 dark:text-zinc-400"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="text-brand size-4 shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              {{ about.role }}
            </div>
            <div
              class="flex items-center gap-3 text-sm text-zinc-600 dark:text-zinc-400"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="text-brand size-4 shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M12 14l9-5-9-5-9 5 9 5z" />
                <path
                  d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"
                />
              </svg>
              MCA — Graphic Era University
            </div>
          </div>

          <!-- Stats -->
          <div class="grid w-full grid-cols-3 gap-4 lg:grid-cols-1">
            <div
              v-for="stat in about.stats"
              :key="stat.label"
              class="rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div class="font-heading text-brand text-2xl font-bold">
                {{ stat.value }}
              </div>
              <div class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-500">
                {{ stat.label }}
              </div>
            </div>
          </div>
        </div>

        <!-- Right — bio + experience + education -->
        <div
          v-motion-fade-right
          :duration="600"
          class="space-y-10 lg:col-span-8"
        >
          <!-- Bio -->
          <div class="space-y-4">
            <p
              v-for="(paragraph, index) in about.bio"
              :key="index"
              class="leading-relaxed text-zinc-600 dark:text-zinc-400"
            >
              {{ paragraph }}
            </p>
          </div>

          <!-- Experience -->
          <div>
            <h3
              class="mb-6 text-sm font-semibold tracking-widest text-zinc-500 uppercase dark:text-zinc-500"
            >
              Experience
            </h3>
            <div class="space-y-4">
              <div
                v-for="exp in about.experience"
                :key="exp.role + exp.period"
                class="flex gap-4 rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900"
              >
                <!-- Icon -->
                <div
                  class="bg-brand/10 border-brand/20 flex size-10 shrink-0 items-center justify-center rounded-lg border"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="text-brand size-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <!-- Info -->
                <div class="min-w-0 flex-1">
                  <div class="flex flex-wrap items-start justify-between gap-2">
                    <span
                      class="text-sm font-medium text-zinc-900 dark:text-white"
                    >
                      {{ exp.role }}
                    </span>
                    <span
                      class="shrink-0 text-xs text-zinc-500 dark:text-zinc-500"
                    >
                      {{ exp.period }}
                    </span>
                  </div>
                  <div class="mt-0.5 text-sm text-zinc-500 dark:text-zinc-500">
                    {{ exp.company }} · {{ exp.location }}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Education -->
          <div>
            <h3
              class="mb-6 text-sm font-semibold tracking-widest text-zinc-500 uppercase dark:text-zinc-500"
            >
              Education
            </h3>
            <div class="space-y-4">
              <div
                v-for="edu in about.education"
                :key="edu.degree"
                class="flex gap-4 rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900"
              >
                <!-- Icon -->
                <div
                  class="bg-brand/10 border-brand/20 flex size-10 shrink-0 items-center justify-center rounded-lg border"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="text-brand size-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path
                      d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
                    />
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"
                    />
                  </svg>
                </div>
                <!-- Info -->
                <div class="min-w-0 flex-1">
                  <div class="flex flex-wrap items-start justify-between gap-2">
                    <span
                      class="text-sm font-medium text-zinc-900 dark:text-white"
                    >
                      {{ edu.degree }}
                    </span>
                    <span
                      class="shrink-0 text-xs text-zinc-500 dark:text-zinc-500"
                    >
                      {{ edu.period }}
                    </span>
                  </div>
                  <div class="mt-0.5 text-sm text-zinc-500 dark:text-zinc-500">
                    {{ edu.institution }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
