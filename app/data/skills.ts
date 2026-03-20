export interface Skill {
  name: string
  icon: string // devicon class
  level: 'primary' | 'secondary'
}

export interface SkillCategory {
  title: string
  skills: Skill[]
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend',
    skills: [
      {
        name: 'React',
        icon: 'devicon-react-original colored',
        level: 'primary',
      },
      { name: 'Next.js', icon: 'devicon-nextjs-plain', level: 'primary' },
      { name: 'Vue', icon: 'devicon-vuejs-plain colored', level: 'primary' },
      { name: 'Nuxt', icon: 'devicon-nuxtjs-plain colored', level: 'primary' },
      {
        name: 'TypeScript',
        icon: 'devicon-typescript-plain colored',
        level: 'primary',
      },
      {
        name: 'JavaScript',
        icon: 'devicon-javascript-plain colored',
        level: 'primary',
      },
      {
        name: 'Tailwind',
        icon: 'devicon-tailwindcss-plain colored',
        level: 'primary',
      },
      { name: 'HTML', icon: 'devicon-html5-plain colored', level: 'secondary' },
      { name: 'CSS', icon: 'devicon-css3-plain colored', level: 'secondary' },
    ],
  },
  {
    title: 'Backend',
    skills: [
      {
        name: 'Node.js',
        icon: 'devicon-nodejs-plain colored',
        level: 'primary',
      },
      { name: 'Express', icon: 'devicon-express-original', level: 'primary' },
      { name: 'PHP', icon: 'devicon-php-plain colored', level: 'primary' },
      { name: 'tRPC', icon: 'devicon-trpc-plain colored', level: 'primary' },
    ],
  },
  {
    title: 'Databases',
    skills: [
      {
        name: 'PostgreSQL',
        icon: 'devicon-postgresql-plain colored',
        level: 'primary',
      },
      { name: 'MySQL', icon: 'devicon-mysql-plain colored', level: 'primary' },
      {
        name: 'MongoDB',
        icon: 'devicon-mongodb-plain colored',
        level: 'primary',
      },
      { name: 'Redis', icon: 'devicon-redis-plain colored', level: 'primary' },
    ],
  },
  {
    title: 'DevOps & Tools',
    skills: [
      {
        name: 'Docker',
        icon: 'devicon-docker-plain colored',
        level: 'primary',
      },
      { name: 'Nginx', icon: 'devicon-nginx-plain colored', level: 'primary' },
      { name: 'Git', icon: 'devicon-git-plain colored', level: 'primary' },
      { name: 'GitHub', icon: 'devicon-github-plain', level: 'primary' },
      { name: 'Linux', icon: 'devicon-linux-plain', level: 'secondary' },
    ],
  },
]
