import { RouterClient } from '@orpc/server'
import { contactRouter } from './contact'
import { adminProjectsRouter } from './admin/projects'
import { adminSkillsRouter } from './admin/skills'
import { adminExperienceRouter } from './admin/experience'

export const appRouter = {
  contact: contactRouter,
  admin: {
    projects: adminProjectsRouter,
    skills: adminSkillsRouter,
    experience: adminExperienceRouter,
  },
}

export type AppRouter = typeof appRouter
export type AppRouterClient = RouterClient<AppRouter>
