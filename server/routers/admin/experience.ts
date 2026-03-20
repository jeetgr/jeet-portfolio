import { ORPCError } from '@orpc/client'
import { eq } from 'drizzle-orm'
import { experience as experienceSchema } from '~~/server/db/schema'
import { adminProcedure } from '~~/server/orpc'
import {
  DeleteExperienceSchema,
  ExperienceSchema,
  UpdateExperienceSchema,
} from '~~/server/schemas/experience'

import { db } from '#server/utils/db'

export const adminExperienceRouter = {
  list: adminProcedure.handler(async () =>
    db.query.experience.findMany({
      orderBy: (s, { asc }) => [asc(s.order)],
    }),
  ),

  create: adminProcedure.input(ExperienceSchema).handler(async ({ input }) => {
    const [experience] = await db
      .insert(experienceSchema)
      .values(input)
      .returning()

    if (!experience) {
      throw new ORPCError('INTERNAL_SERVER_ERROR', {
        message: 'Failed to create experience',
      })
    }

    return experience
  }),

  update: adminProcedure
    .input(UpdateExperienceSchema)
    .handler(async ({ input }) => {
      const { id, ...data } = input
      const [experience] = await db
        .update(experienceSchema)
        .set(data)
        .where(eq(experienceSchema.id, id))
        .returning()

      if (!experience) {
        throw new ORPCError('INTERNAL_SERVER_ERROR', {
          message: 'Failed to update experience',
        })
      }

      return experience
    }),

  delete: adminProcedure
    .input(DeleteExperienceSchema)
    .handler(async ({ input }) => {
      await db.delete(experienceSchema).where(eq(experienceSchema.id, input.id))
      return { success: true }
    }),
}
