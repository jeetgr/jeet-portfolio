import { publicProcedure } from '#server/orpc'
import { db } from '#server/utils/db'

export const portfolioRouter = {
  projects: publicProcedure.handler(async () => {
    const rows = await db.query.projects.findMany({
      orderBy: (p, { asc }) => [asc(p.order)],
    })
    // parse tags JSON string back to array
    return rows.map((p) => ({
      ...p,
      // oxlint-disable-next-line typescript/no-unsafe-type-assertion
      tags: JSON.parse(p.tags) as string[],
    }))
  }),

  skills: publicProcedure.handler(async () => {
    return await db.query.skills.findMany({
      orderBy: (s, { asc }) => [asc(s.category), asc(s.order)],
    })
  }),

  experience: publicProcedure.handler(async () => {
    return await db.query.experience.findMany({
      orderBy: (e, { asc }) => [asc(e.order)],
    })
  }),

  education: publicProcedure.handler(async () => {
    return await db.query.education.findMany({
      orderBy: (e, { asc }) => [asc(e.order)],
    })
  }),
}
