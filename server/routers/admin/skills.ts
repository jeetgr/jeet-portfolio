import { ORPCError } from '@orpc/client'
import { eq } from 'drizzle-orm'
import { skills } from '~~/server/db/schema'
import { adminProcedure } from '~~/server/orpc'
import {
  DeleteSkillSchema,
  SkillSchema,
  UpdateSkillSchema,
} from '~~/server/schemas/skill'

import { db } from '#server/utils/db'

export const adminSkillsRouter = {
  list: adminProcedure.handler(async () =>
    db.query.skills.findMany({
      orderBy: (s, { asc }) => [asc(s.category), asc(s.order)],
    }),
  ),

  create: adminProcedure.input(SkillSchema).handler(async ({ input }) => {
    const [skill] = await db.insert(skills).values(input).returning()

    if (!skill) {
      throw new ORPCError('INTERNAL_SERVER_ERROR', {
        message: 'Failed to create skill',
      })
    }

    return skill
  }),

  update: adminProcedure.input(UpdateSkillSchema).handler(async ({ input }) => {
    const { id, ...data } = input
    const [skill] = await db
      .update(skills)
      .set(data)
      .where(eq(skills.id, id))
      .returning()

    if (!skill) {
      throw new ORPCError('INTERNAL_SERVER_ERROR', {
        message: 'Failed to update skill',
      })
    }

    return skill
  }),

  delete: adminProcedure.input(DeleteSkillSchema).handler(async ({ input }) => {
    await db.delete(skills).where(eq(skills.id, input.id))
    return { success: true }
  }),
}
