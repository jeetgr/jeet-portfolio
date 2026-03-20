import { os } from '@orpc/server'
import type { H3Event } from 'h3'

export interface ORPCContext {
  event: H3Event
}

// base procedure — all procedures extend this
export const baseProcedure = os.$context<ORPCContext>()

// public procedure — alias, no auth required
export const publicProcedure = baseProcedure
