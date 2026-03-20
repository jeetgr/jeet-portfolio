import type { AppRouterClient } from '~~/server/routers'

declare module '#app' {
  interface NuxtApp {
    $client: AppRouterClient
  }
}

declare module 'vue' {
  interface ComponentCustomProperties {
    $client: AppRouterClient
  }
}
