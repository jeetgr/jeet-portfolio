<script setup lang="ts">
  const { $client } = useNuxtApp()


  const { data: skills } = await useAsyncData('skills', () =>
    $client.portfolio.skills(),
  )


  const skillCategories = computed(() => {
    if (!skills.value) return []

    const grouped = skills.value.reduce(
      (acc, skill) => {
        if (!acc[skill.category]) {
          acc[skill.category] = { title: skill.category, skills: [] }
        }
        acc[skill.category]?.skills.push(skill)
        return acc
      },
      {} as Record<
        string,
        { title: string; skills: NonNullable<typeof skills.value> }
      >,
    )

    return Object.values(grouped)
  })
</script>

<template>
  <section id="skills" class="section-divider py-24">
    <div class="mx-auto max-w-5xl px-6">
      <!-- Section header -->
      <div v-motion-fade-up :duration="600" class="mb-16">
        <span class="text-brand text-sm font-medium tracking-widest uppercase">
          Tech Stack
        </span>
        <h2
          class="mt-2 text-3xl font-bold text-zinc-900 sm:text-4xl dark:text-white"
        >
          Skills & Technologies
        </h2>
        <p class="mt-3 max-w-lg text-zinc-600 dark:text-zinc-400">
          Technologies I work with daily — from frontend to infrastructure.
        </p>
      </div>

      <!-- Skill categories -->
      <div class="space-y-12">
        <div
          v-for="(category, index) in skillCategories"
          :key="category.title"
          v-motion-fade-up
          :duration="600"
          :delay="index * 150"
        >
          <!-- Category title -->
          <h3
            class="mb-6 text-sm font-semibold tracking-widest text-zinc-500 uppercase dark:text-zinc-500"
          >
            {{ category.title }}
          </h3>

          <!-- Skills grid -->
          <div class="flex flex-wrap gap-3">
            <div
              v-for="skill in category.skills"
              :key="skill.name"
              class="group hover:border-brand/50 hover:bg-brand/5 flex cursor-default items-center gap-2.5 rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-2.5 transition-all duration-200 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <i :class="[skill.icon, 'text-xl']" />
              <span
                class="text-sm font-medium text-zinc-700 transition-colors group-hover:text-zinc-900 dark:text-zinc-300 dark:group-hover:text-white"
              >
                {{ skill.name }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
