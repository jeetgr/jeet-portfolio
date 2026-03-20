import { RouterClient } from '@orpc/server'

import { adminExperienceRouter } from './admin/experience'
import { adminProjectsRouter } from './admin/projects'
import { adminSkillsRouter } from './admin/skills'
import { contactRouter } from './contact'
import { portfolioRouter } from './portfolio'

export const appRouter = {
  contact: contactRouter,
  portfolio: portfolioRouter,
  admin: {
    projects: adminProjectsRouter,
    skills: adminSkillsRouter,
    experience: adminExperienceRouter,
  },
}

export type AppRouter = typeof appRouter
export type AppRouterClient = RouterClient<AppRouter>
