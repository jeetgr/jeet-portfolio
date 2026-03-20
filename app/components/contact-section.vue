<script setup lang="ts">
  const {
    name,
    nameAttrs,
    email,
    emailAttrs,
    message,
    messageAttrs,
    errors,
    status,
    errorMessage,
    isSubmitting,
    submit,
  } = useContactForm()


  const socials = [
    {
      label: 'jeetgangwar625@gmail.com',
      href: 'mailto:jeetgangwar625@gmail.com',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" class="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>`,
    },
    {
      label: 'linkedin.com/in/jeet-gangwar',
      href: 'https://linkedin.com/in/jeet-gangwar',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" class="size-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
    },
    {
      label: 'github.com/jeetgr',
      href: 'https://github.com/jeetgr',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" class="size-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>`,
    },
  ]
</script>

<template>
  <section id="contact" class="section-divider py-24">
    <div class="mx-auto max-w-5xl px-6">
      <!-- Section header -->
      <div v-motion-fade-up :duration="600" class="mb-16">
        <span class="text-brand text-sm font-medium tracking-widest uppercase">
          Contact
        </span>
        <h2
          class="mt-2 text-3xl font-bold text-zinc-900 sm:text-4xl dark:text-white"
        >
          Let's Work Together
        </h2>
        <p class="mt-3 max-w-lg text-zinc-600 dark:text-zinc-400">
          Have a project in mind or just want to chat? I'm always open to new
          opportunities.
        </p>
      </div>

      <div class="grid grid-cols-1 gap-16 lg:grid-cols-2">
        <!-- Left — contact info -->
        <div v-motion-fade-left :duration="600" class="space-y-8">
          <p class="leading-relaxed text-zinc-600 dark:text-zinc-400">
            I'm currently open to full-time roles and freelance projects.
            Whether it's a quick question or a big idea — drop me a message.
          </p>

          <div class="space-y-4">
            <a
              v-for="social in socials"
              :key="social.label"
              :href="social.href"
              target="_blank"
              rel="noopener noreferrer"
              class="hover:text-brand dark:hover:text-brand group flex items-center gap-3 text-zinc-600 transition-colors dark:text-zinc-400"
            >
              <span
                class="group-hover:border-brand/40 rounded-lg border border-zinc-200 p-2 transition-colors dark:border-zinc-800"
                v-html="social.icon"
              />
              <span class="text-sm font-medium">{{ social.label }}</span>
            </a>
          </div>
        </div>

        <!-- Right — form -->
        <div v-motion-fade-right :duration="600" class="space-y-4">
          <form class="space-y-4" @submit="submit">
            <!-- Success state -->
            <Transition
              enter-active-class="transition duration-300 ease-out"
              enter-from-class="opacity-0 translate-y-2"
              enter-to-class="opacity-100 translate-y-0"
            >
              <div
                v-if="status === 'success'"
                class="rounded-lg border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-700 dark:border-green-800 dark:bg-green-950 dark:text-green-400"
              >
                ✅ Message sent! I'll get back to you soon.
              </div>
            </Transition>

            <!-- Error state -->
            <div
              v-if="status === 'error'"
              class="rounded-lg border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-400"
            >
              {{ errorMessage }}
            </div>

            <!-- Name -->
            <div>
              <label
                for="name"
                class="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300"
              >
                Name
              </label>
              <input
                id="name"
                v-model="name"
                v-bind="nameAttrs"
                type="text"
                placeholder="Your name"
                :disabled="isSubmitting"
                :class="[
                  'focus:ring-brand/50 focus:border-brand w-full rounded-lg border bg-white px-4 py-2.5 text-zinc-900 placeholder-zinc-400 transition focus:ring-2 focus:outline-none disabled:opacity-50 dark:bg-zinc-900 dark:text-white dark:placeholder-zinc-600',
                  errors.name
                    ? 'border-red-400 dark:border-red-600'
                    : 'border-zinc-200 dark:border-zinc-800',
                ]"
              />
              <!-- VeeValidate error -->
              <VeeErrorMessage
                name="name"
                class="mt-1.5 text-xs text-red-500 dark:text-red-400"
              />
            </div>

            <!-- Email -->
            <div>
              <label
                for="email"
                class="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300"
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
                  'focus:ring-brand/50 focus:border-brand w-full rounded-lg border bg-white px-4 py-2.5 text-zinc-900 placeholder-zinc-400 transition focus:ring-2 focus:outline-none disabled:opacity-50 dark:bg-zinc-900 dark:text-white dark:placeholder-zinc-600',
                  errors.email
                    ? 'border-red-400 dark:border-red-600'
                    : 'border-zinc-200 dark:border-zinc-800',
                ]"
              />
              <VeeErrorMessage
                name="email"
                class="mt-1.5 text-xs text-red-500 dark:text-red-400"
              />
            </div>

            <!-- Message -->
            <div>
              <label
                for="message"
                class="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300"
              >
                Message
              </label>
              <textarea
                id="message"
                v-model="message"
                v-bind="messageAttrs"
                rows="5"
                placeholder="Tell me about your project..."
                :disabled="isSubmitting"
                :class="[
                  'focus:ring-brand/50 focus:border-brand w-full resize-none rounded-lg border bg-white px-4 py-2.5 text-zinc-900 placeholder-zinc-400 transition focus:ring-2 focus:outline-none disabled:opacity-50 dark:bg-zinc-900 dark:text-white dark:placeholder-zinc-600',
                  errors.message
                    ? 'border-red-400 dark:border-red-600'
                    : 'border-zinc-200 dark:border-zinc-800',
                ]"
              />
              <VeeErrorMessage
                name="message"
                class="mt-1.5 text-xs text-red-500 dark:text-red-400"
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
              {{ isSubmitting ? 'Sending...' : 'Send Message' }}
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>
