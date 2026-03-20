<script setup lang="ts">
  const roles = [
    'Full Stack Developer',
    'React Developer',
    'Vue Developer',
    'Node.js Developer',
    'Open Source Enthusiast',
  ]


  const currentRole = ref('')
  const currentIndex = ref(0)
  const isDeleting = ref(false)
  const typingSpeed = ref(100)


  const type = () => {
    const fullText = roles[currentIndex.value]
    if (!fullText) return


    if (!isDeleting.value) {
      currentRole.value = fullText.slice(0, currentRole.value.length + 1)


      if (currentRole.value === fullText) {
        // pause at end before deleting
        typingSpeed.value = 1800
        isDeleting.value = true
      } else {
        typingSpeed.value = 100
      }
    } else {
      currentRole.value = fullText.slice(0, currentRole.value.length - 1)


      if (currentRole.value === '') {
        isDeleting.value = false
        currentIndex.value = (currentIndex.value + 1) % roles.length
        typingSpeed.value = 400
      } else {
        typingSpeed.value = 50
      }
    }


    setTimeout(type, typingSpeed.value)
  }


  onMounted(() => {
    type()
  })


  const socials = [
    {
      label: 'GitHub',
      href: 'https://github.com/jeetgr',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" class="size-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>`,
    },
    {
      label: 'LinkedIn',
      href: 'https://linkedin.com/in/jeet-gangwar',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" class="size-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
    },
    {
      label: 'Email',
      href: 'mailto:jeetgangwar625@gmail.com',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" class="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>`,
    },
  ]
</script>

<template>
  <section class="relative flex min-h-screen items-center overflow-hidden">
    <!-- Background grid -->
    <div
      class="absolute inset-0 bg-[linear-gradient(to_right,#8882_1px,transparent_1px),linear-gradient(to_bottom,#8882_1px,transparent_1px)] mask-[radial-gradient(ellipse_80%_80%_at_center,black,transparent)] bg-size-[48px_48px]"
    />

    <!-- Glow blob -->
    <div
      class="bg-brand/10 pointer-events-none absolute top-1/4 left-1/2 size-150 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
    />

    <div class="relative mx-auto max-w-5xl px-6 py-32">
      <!-- Badge -->
      <div
        v-motion-fade-up
        :duration="600"
        :delay="0"
        class="mb-8 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-sm text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
      >
        <span class="size-2 animate-pulse rounded-full bg-green-500" />
        Available for work
      </div>

      <!-- Main heading -->
      <h1
        v-motion-fade-up
        :duration="600"
        :delay="100"
        class="text-5xl leading-tight font-bold text-zinc-900 sm:text-6xl lg:text-7xl dark:text-white"
      >
        Hey, I'm<br />
        <span class="text-brand">Jeet Gangwar</span>
      </h1>

      <!-- Typing animation -->
      <div
        v-motion-fade-up
        :duration="600"
        :delay="200"
        class="mt-4 flex h-10 items-center"
      >
        <span
          class="text-xl font-medium text-zinc-600 sm:text-2xl dark:text-zinc-400"
        >
          {{ currentRole }}<span class="text-brand animate-pulse">|</span>
        </span>
      </div>

      <!-- Bio -->
      <p
        v-motion-fade-up
        :duration="600"
        :delay="300"
        class="mt-6 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400"
      >
        Full-stack developer with 1.5+ years of experience building modern web
        apps. I love clean architecture, real-time systems, and shipping things
        that matter.
      </p>

      <!-- CTA buttons -->
      <div
        v-motion-fade-up
        :duration="600"
        :delay="400"
        class="mt-10 flex flex-wrap gap-4"
      >
        <a
          href="#projects"
          class="bg-brand hover:bg-brand-dark rounded-lg px-6 py-3 font-medium text-white transition-colors duration-200"
        >
          View Projects
        </a>
        <a
          href="#contact"
          class="rounded-lg border border-zinc-200 px-6 py-3 font-medium text-zinc-700 transition-colors duration-200 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          Contact Me
        </a>
      </div>

      <!-- Social links -->
      <div
        v-motion-fade-up
        :duration="600"
        :delay="500"
        class="mt-10 flex items-center gap-4"
      >
        <a
          v-for="social in socials"
          :key="social.label"
          :href="social.href"
          :aria-label="social.label"
          target="_blank"
          rel="noopener noreferrer"
          class="rounded-lg p-2 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
          v-html="social.icon"
        />
      </div>
    </div>
  </section>
</template>
