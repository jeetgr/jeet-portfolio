export interface Project {
  title: string
  description: string
  longDescription: string
  tags: string[]
  github?: string
  live?: string
  featured: boolean
}

export const projects: Project[] = [
  {
    title: 'Make Your Resume',
    description: 'Resume builder with real-time preview and dynamic templates.',
    longDescription:
      'Built dynamic resume templates with real-time preview using Next.js. Implemented a lightweight custom email–password authentication system. Designed a clean UI with all data handled client-side.',
    tags: ['Next.js', 'TypeScript', 'React'],
    github: 'https://github.com/jeetgr',
    live: 'https://jeetgangwar.com',
    featured: true,
  },
  {
    title: 'Promptopia',
    description: 'Full-stack prompt sharing app with auth and SSR.',
    longDescription:
      'Developed a full-stack prompt-sharing flow with server-side rendering. Added authentication and protected routes for managing personal prompts. Built UI components for creating, browsing, and viewing prompts.',
    tags: ['Next.js', 'MongoDB', 'NextAuth'],
    github: 'https://github.com/jeetgr',
    featured: true,
  },
  {
    title: 'Real-time Sync Engine',
    description: 'Multi-user shared state synchronization using Socket.io.',
    longDescription:
      'Implemented real-time synchronization with Socket.io to solve multi-user shared-state consistency issues at Zanthium Technosoft. Handled complex state merging across concurrent sessions.',
    tags: ['Node.js', 'Socket.io', 'PostgreSQL', 'Redis'],
    featured: true,
  },
]
