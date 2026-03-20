import { ORPCError, os } from '@orpc/server'
import type { H3Event } from 'h3'
import { toWebRequest } from 'h3'

import { auth } from '#server/utils/auth'

export interface ORPCContext {
  event: H3Event
}

export const baseProcedure = os.$context<ORPCContext>()
export const publicProcedure = baseProcedure

export const protectedProcedure = baseProcedure.use(
  async ({ context, next }) => {
    const session = await auth.api.getSession({
      headers: toWebRequest(context.event).headers,
    })

    if (!session) {
      throw new ORPCError('UNAUTHORIZED', {
        message: 'You must be logged in',
      })
    }

    return next({
      context: {
        user: session.user,
        session: session.session,
      },
    })
  },
)

export const adminProcedure = protectedProcedure.use(
  async ({ context, next }) => {
    if (context.user.role !== 'admin') {
      throw new ORPCError('FORBIDDEN', {
        message: 'Admin access only',
      })
    }

    return next()
  },
)
