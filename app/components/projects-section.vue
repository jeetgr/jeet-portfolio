<script setup lang="ts">
  const { $client } = useNuxtApp()


  const { data: projects } = await useAsyncData('projects', () =>
    $client.portfolio.projects(),
  )
  const featured = computed(
    () => projects.value?.filter((p) => p.featured) ?? [],
  )
</script>

<template>
  <section id="projects" class="section-divider py-24">
    <div class="mx-auto max-w-5xl px-6">
      <!-- Section header -->
      <div v-motion-fade-up :duration="600" class="mb-16">
        <span class="text-brand text-sm font-medium tracking-widest uppercase">
          Work
        </span>
        <h2
          class="mt-2 text-3xl font-bold text-zinc-900 sm:text-4xl dark:text-white"
        >
          Featured Projects
        </h2>

        <p class="mt-3 max-w-lg text-zinc-600 dark:text-zinc-400">
          Things I've built — from side projects to production systems.
        </p>
      </div>

      <!-- Projects grid -->
      <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="(project, index) in featured"
          :key="project.title"
          v-motion-fade-up
          :duration="600"
          :delay="index * 100"
        >
          <ProjectCard :project="project" />
        </div>
      </div>

      <!-- GitHub CTA -->
      <div
        v-motion-fade-up
        :duration="600"
        :delay="300"
        class="mt-12 text-center"
      >
        <a
          href="https://github.com/jeetgr"
          target="_blank"
          rel="noopener noreferrer"
          class="group inline-flex items-center gap-2 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
        >
          See more on GitHub
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="size-4 transition-transform group-hover:translate-x-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        </a>
      </div>
    </div>
  </section>
</template>
