// Replace the placeholder contact links below with your real ones.
export const site = {
  name: 'Dina Fitriani',
  title: 'Multidisciplinary Creative Professional',
  location: 'Indonesia',
  email: 'hello@dinafitriani.com',
  linkedin: 'https://www.linkedin.com/',
  cv: '#',
  tagline:
    'Helping brands connect ideas, people, and business goals through marketing, strategy, and creative thinking.',
  statement:
    'I work across marketing, brand development, and visual communication. I enjoy understanding the problem, finding the idea, and figuring out how to make it happen.',
}

export const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export const socials = [
  { label: 'LinkedIn', href: site.linkedin },
  { label: 'Email', href: `mailto:${site.email}` },
  { label: 'CV', href: site.cv },
]

export const capabilities = [
  'Marketing',
  'Brand Development',
  'Brand Strategy',
  'Integrated Marketing',
  'Brand Campaigns',
  'Art Direction',
  'Visual Communication',
  'Creative Thinking',
]

export type Project = {
  slug: string
  title: string
  discipline: string
  organisation: string
  services: string[]
  cover: string
  details: [string, string]
  overview: string
  approach: string
}

export const projects: Project[] = [
  {
    slug: 'vml-wpp',
    title: 'VML / WPP',
    discipline: 'Brand Campaigns & Integrated Marketing',
    organisation: 'VML / WPP',
    services: ['Brand Campaigns', 'Integrated Marketing'],
    cover: '/images/project-vml.png',
    details: ['/images/detail-1.png', '/images/detail-2.png'],
    overview:
      'Work across brand campaigns and integrated marketing at VML / WPP. This page is a placeholder: replace it with the campaigns, your role, and the outcomes you are able to share.',
    approach:
      'Understand the problem, find the idea, and work out how to make it happen across channels. Add your own process, credits, and results here.',
  },
  {
    slug: 'dreambox',
    title: 'Dreambox',
    discipline: 'Brand Strategy & Marketing Development',
    organisation: 'Dreambox',
    services: ['Brand Strategy', 'Marketing Development'],
    cover: '/images/project-dreambox.png',
    details: ['/images/detail-2.png', '/images/detail-1.png'],
    overview:
      'Brand strategy and marketing development work at Dreambox. This page is a placeholder: replace it with the challenge, the strategy, and the work that came out of it.',
    approach:
      'Connect ideas, people, and business goals. Add your own process, deliverables, and credits here.',
  },
  {
    slug: 'independent-work',
    title: 'Independent Work',
    discipline: 'Art Direction & Visual Communication',
    organisation: 'Independent',
    services: ['Art Direction', 'Visual Communication'],
    cover: '/images/project-independent.png',
    details: ['/images/detail-1.png', '/images/detail-2.png'],
    overview:
      'Self-initiated and freelance work in art direction and visual communication. This page is a placeholder: replace it with selected projects, clients, and your role in each.',
    approach:
      'Find the visual language that carries the idea. Add your own process, references, and final work here.',
  },
]

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug)
}

export function getNextProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug)
  return projects[(i + 1) % projects.length]
}

export function labelFor(pathname: string) {
  if (pathname === '/') return 'Home'
  const nav = navItems.find((n) => n.href === pathname)
  if (nav) return nav.label
  if (pathname.startsWith('/work/')) {
    return getProject(pathname.replace('/work/', ''))?.title ?? 'Work'
  }
  return 'Dina Fitriani'
}
