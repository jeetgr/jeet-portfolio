interface SeoOptions {
  title?: string
  description?: string
  image?: string
}

export const useSeo = (options: SeoOptions = {}) => {
  const {
    title = 'Jeet Gangwar — Full Stack Developer',
    description = 'Full-stack developer with 1.5+ years of experience building modern web apps using React, Next.js, Node.js, tRPC, PostgreSQL and Docker.',
    image = 'https://jeetgangwar.com/og-image.png',
  } = options

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogImage: image,
    ogType: 'website',
    ogUrl: 'https://jeetgangwar.com',
    twitterCard: 'summary_large_image',
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: image,
    author: 'Jeet Gangwar',
  })
}
