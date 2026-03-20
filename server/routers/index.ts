import { RouterClient } from '@orpc/server'
import { contactRouter } from './contact'

export const appRouter = {
  contact: contactRouter,
}

export type AppRouter = typeof appRouter

export type AppRouterClient = RouterClient<typeof appRouter>
