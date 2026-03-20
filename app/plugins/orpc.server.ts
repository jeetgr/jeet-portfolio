import { createRouterClient } from '@orpc/server'
import type { ORPCContext } from '~~/server/orpc'
import { appRouter, type AppRouter } from '~~/server/routers'

export default defineNuxtPlugin(() => {
  const event = useRequestEvent()

  if (!event) {
    throw new Error('No event found')
  }

  const client = createRouterClient<AppRouter, ORPCContext>(appRouter, {
    context: {
      event: event,
    },
  })

  return {
    provide: {
      client,
    },
  }
})
