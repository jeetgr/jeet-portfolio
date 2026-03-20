import { ORPCError } from '@orpc/client'
import { asc, eq } from 'drizzle-orm'
import { projects } from '~~/server/db/schema'
import { adminProcedure } from '~~/server/orpc'
import {
  ProjectSchema,
  UpdateProjectSchema,
  DeleteProjectSchema,
} from '~~/server/schemas/project'

import { db } from '#server/utils/db'

export const adminProjectsRouter = {
  list: adminProcedure.handler(async () =>
    db.select().from(projects).orderBy(asc(projects.order)),
  ),

  create: adminProcedure.input(ProjectSchema).handler(async ({ input }) => {
    const [project] = await db
      .insert(projects)
      .values({
        ...input,
        tags: JSON.stringify(input.tags),
      })
      .returning()

    if (!project) {
      throw new ORPCError('INTERNAL_SERVER_ERROR', {
        message: 'Failed to create project',
      })
    }

    return project
  }),

  update: adminProcedure
    .input(UpdateProjectSchema)
    .handler(async ({ input }) => {
      const { id, ...data } = input
      const [project] = await db
        .update(projects)
        .set({
          ...data,
          tags: JSON.stringify(data.tags),
          updatedAt: new Date(),
        })
        .where(eq(projects.id, id))
        .returning()

      if (!project) {
        throw new ORPCError('INTERNAL_SERVER_ERROR', {
          message: 'Failed to update project',
        })
      }

      return project
    }),

  delete: adminProcedure
    .input(DeleteProjectSchema)
    .handler(async ({ input }) => {
      await db.delete(projects).where(eq(projects.id, input.id))
      return { success: true }
    }),
}
