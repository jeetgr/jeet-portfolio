import { projects, skills, experience, education } from '../db/schema'
// oxlint-disable no-console
import { db } from '../utils/db'

await db.insert(projects).values([
  {
    title: 'Make Your Resume',
    description: 'Resume builder with real-time preview and dynamic templates.',
    longDescription:
      'Built dynamic resume templates with real-time preview using Next.js. Implemented a lightweight custom email-password authentication system. Designed a clean UI with all data handled client-side.',
    tags: JSON.stringify(['Next.js', 'TypeScript', 'React']),
    github: 'https://github.com/jeetgr',
    live: 'https://jeetgangwar.com',
    featured: true,
    order: 1,
  },
  {
    title: 'Promptopia',
    description: 'Full-stack prompt sharing app with auth and SSR.',
    longDescription:
      'Developed a full-stack prompt-sharing flow with server-side rendering. Added authentication and protected routes for managing personal prompts.',
    tags: JSON.stringify(['Next.js', 'MongoDB', 'NextAuth']),
    github: 'https://github.com/jeetgr',
    featured: true,
    order: 2,
  },
])

await db.insert(skills).values([
  {
    name: 'React',
    icon: 'devicon-react-original colored',
    category: 'Frontend',
    level: 'primary',
    order: 1,
  },
  {
    name: 'Next.js',
    icon: 'devicon-nextjs-plain',
    category: 'Frontend',
    level: 'primary',
    order: 2,
  },
  {
    name: 'Vue',
    icon: 'devicon-vuejs-plain colored',
    category: 'Frontend',
    level: 'primary',
    order: 3,
  },
  {
    name: 'TypeScript',
    icon: 'devicon-typescript-plain colored',
    category: 'Frontend',
    level: 'primary',
    order: 4,
  },
  {
    name: 'Node.js',
    icon: 'devicon-nodejs-plain colored',
    category: 'Backend',
    level: 'primary',
    order: 1,
  },
  {
    name: 'PostgreSQL',
    icon: 'devicon-postgresql-plain colored',
    category: 'Databases',
    level: 'primary',
    order: 1,
  },
  {
    name: 'Docker',
    icon: 'devicon-docker-plain colored',
    category: 'DevOps & Tools',
    level: 'primary',
    order: 1,
  },
])

await db.insert(experience).values([
  {
    role: 'Full Stack Developer',
    company: 'Zanthium Technosoft Pvt Ltd',
    location: 'Rudrapur, Uttarakhand',
    startDate: 'Oct 2024',
    endDate: null,
    order: 1,
  },
  {
    role: 'PHP Backend Developer',
    company: 'Zanthium Technosoft Pvt Ltd',
    location: 'Rudrapur, Uttarakhand',
    startDate: 'Jul 2024',
    endDate: 'Oct 2024',
    order: 2,
  },
])

await db.insert(education).values([
  {
    degree: 'Master of Computer Applications',
    institution: 'Graphic Era Deemed University',
    period: 'Expected 2027',
    order: 1,
  },
  {
    degree: 'Bachelor of Computer Applications',
    institution: 'Shriram Institute of Management & Technology',
    period: '2021 — 2024',
    order: 2,
  },
])

console.log('✅ Portfolio data seeded!')
