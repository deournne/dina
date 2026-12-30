// Replace the placeholder contact links below with your real ones.
export const site = {
  name: 'Dina Fitriani',
  title: 'Multidisciplinary Creative Professional',
  location: 'Indonesia',
  email: 'dinafitriani@gmail.com',
  linkedin: 'https://www.linkedin.com/',
  // Country code + number, e.g. '+62 812 3456 7890'. Leave `number` empty until you have it.
  whatsapp: { number: '+6285110547955', display: '+6285110547955' },
  cv: '#',
  tagline:
    'I THINK (sometimes overthink).\nI CREATE.\nI MAKE THINGS HAPPEN.',
  statement:
    'I work across marketing, brand development, and visual communication. I enjoy understanding the problem, finding the idea, and figuring out how to make it happen.',
}

export const whatsappHref = site.whatsapp.number
  ? `https://wa.me/${site.whatsapp.number.replace(/\D/g, '')}`
  : '/contact'

export const whatsappLabel = site.whatsapp.display
  ? `WhatsApp · ${site.whatsapp.display}`
  : 'WhatsApp'

export const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export const socials = [
  { label: 'LinkedIn', href: site.linkedin },
  { label: 'Email', href: `mailto:${site.email}` },
  { label: 'WhatsApp', href: whatsappHref },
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

export const workIntro = {
  heading: 'A LITTLE BIT OF EVERYTHING.',
  text: "Different interests, different projects, and different ways of making things. Here's a little look at what I do.",
}

export type CategoryId = 'professional' | 'personal' | 'film'

export type Category = {
  id: CategoryId
  number: string
  label: string
  title: string
  description: string
}

export const categories: Category[] = [
  {
    id: 'professional',
    number: '01',
    label: 'Professional Work',
    title: "Things I've worked on.",
    description:
      'Real briefs, real deadlines, and a lot of teamwork. A collection of projects and experiences from working with brands and creative agencies.',
  },
  {
    id: 'personal',
    number: '02',
    label: 'Personal Practice',
    title: 'Things I make for myself.',
    description:
      'Some things start with an idea. Others start with curiosity, boredom, or just wanting to try something new. This is where I experiment, make things, and follow whatever catches my attention.',
  },
  {
    id: 'film',
    number: '03',
    label: 'Film & Acting',
    title: 'Stories I get to be part of.',
    description:
      'Sometimes I tell stories behind the scenes. Sometimes I get to step in front of the camera and become part of the story myself.',
  },
]

export type Experience = {
  id: string
  company: string
  role: string
  period: string
  involving: string[]
  projectSlugs: string[]
}

export const experiences: Experience[] = [
  {
    id: 'vml-wpp',
    company: 'VML / WPP',
    role: 'Account Executive Intern',
    period: 'June 2025 – September 2025',
    involving: [
      'Integrated campaigns',
      'Social media communication',
      'Creative coordination',
      'Video editing',
    ],
    projectSlugs: ['milo', 'lactogrow', 'dancow'],
  },
  {
    id: 'dreambox',
    company: 'DREAMBOX',
    role: 'Marketing Executive',
    period: 'July 2026 – November 2026',
    involving: [
      'Brand development',
      'Marketing strategy',
      'Market and competitor research',
      'Campaign planning',
      'Client presentations',
      'Business development proposals',
    ],
    projectSlugs: ['dreambox'],
  },
]

export type Project = {
  slug: string
  category: CategoryId
  title: string
  discipline: string
  organisation: string
  /** Deliverables, areas of involvement, or mediums, depending on category. */
  services: string[]
  cover: string
  details: string[]
  overview: string
  approach: string
  role?: string
  period?: string
  /** Professional case studies: what was done by you vs. with the team. */
  contribution?: { mine: string[]; team: string[] }
  /** Film: a YouTube or Vimeo embed URL. Use '' to show a "coming soon" frame. */
  video?: string
  featured?: boolean
  /** Home page card text, when it differs from the project page. */
  home?: { title: string; subtitle: string }
}

const vmlScope = experiences[0].involving
const placeholderOverview =
  'Placeholder: add the brief, your role, and what you are able to share. Results and campaign materials are intentionally left out until you add them.'
const placeholderApproach =
  'Placeholder: describe how you worked on it, who you worked with, and what you personally owned.'

export const projects: Project[] = [
  {
    slug: 'milo',
    category: 'professional',
    title: 'MILO',
    discipline: 'Brand project at VML / WPP',
    organisation: 'VML / WPP',
    role: 'Account Executive Intern',
    period: 'June 2025 – September 2025',
    services: vmlScope,
    cover: '/images/project-vml.png',
    details: ['/images/detail-1.png', '/images/detail-2.png'],
    overview: placeholderOverview,
    approach: placeholderApproach,
    contribution: { mine: [], team: [] },
    featured: true,
    home: { title: 'Brands', subtitle: "Things I've worked on." },
  },
  {
    slug: 'lactogrow',
    category: 'professional',
    title: 'LACTOGROW',
    discipline: 'Brand project at VML / WPP',
    organisation: 'VML / WPP',
    role: 'Account Executive Intern',
    period: 'June 2025 – September 2025',
    services: vmlScope,
    cover: '/images/project-vml.png',
    details: ['/images/detail-2.png', '/images/detail-1.png'],
    overview: placeholderOverview,
    approach: placeholderApproach,
    contribution: { mine: [], team: [] },
  },
  {
    slug: 'dancow',
    category: 'professional',
    title: 'DANCOW',
    discipline: 'Brand project at VML / WPP',
    organisation: 'VML / WPP',
    role: 'Account Executive Intern',
    period: 'June 2025 – September 2025',
    services: vmlScope,
    cover: '/images/project-vml.png',
    details: ['/images/detail-1.png', '/images/detail-2.png'],
    overview: placeholderOverview,
    approach: placeholderApproach,
    contribution: { mine: [], team: [] },
  },
  {
    slug: 'dreambox',
    category: 'professional',
    title: 'Dreambox Marketing',
    discipline: 'Marketing at Dreambox',
    organisation: 'Dreambox',
    role: 'Marketing Executive',
    period: 'July 2026 – November 2026',
    services: experiences[1].involving,
    cover: '/images/project-dreambox.png',
    details: ['/images/detail-2.png', '/images/detail-1.png'],
    overview: placeholderOverview,
    approach: placeholderApproach,
    contribution: { mine: [], team: [] },
  },

  {
    slug: 'writing',
    category: 'personal',
    title: 'Writing & Creative Writing',
    discipline: 'Words',
    organisation: 'Personal',
    services: ['Writing', 'Creative Writing'],
    cover: '/images/personal-writing.png',
    details: ['/images/detail-1.png', '/images/personal-experiments.png'],
    overview:
      'Placeholder: add what writing means to you and the pieces you want to show.',
    approach:
      'Placeholder: describe where the ideas come from and how a piece goes from first line to finished.',
  },
  {
    slug: 'color-grading',
    category: 'personal',
    title: 'Color Grading & Photo Editing',
    discipline: 'Image',
    organisation: 'Personal',
    services: ['Color Grading', 'Photo Editing'],
    cover: '/images/personal-color-grading.png',
    details: ['/images/film-short.png', '/images/detail-2.png'],
    overview:
      'Placeholder: add before and after frames and the looks you have built.',
    approach:
      'Placeholder: describe your references, tools, and how you decide on a look.',
    featured: true,
    home: { title: 'Personal Projects', subtitle: "Things I make for myself and what I'm into." },
  },
  {
    slug: 'sculpting',
    category: 'personal',
    title: 'Sculpting',
    discipline: 'Object',
    organisation: 'Personal',
    services: ['Sculpting'],
    cover: '/images/personal-sculpting.png',
    details: ['/images/personal-painting.png', '/images/detail-1.png'],
    overview: 'Placeholder: add the pieces you have made and the materials you used.',
    approach: 'Placeholder: describe the process from sketch to finished form.',
  },
  {
    slug: 'painting',
    category: 'personal',
    title: 'Painting',
    discipline: 'Surface',
    organisation: 'Personal',
    services: ['Painting'],
    cover: '/images/personal-painting.png',
    details: ['/images/personal-sculpting.png', '/images/detail-2.png'],
    overview: 'Placeholder: add the paintings you want to show and a note on each.',
    approach: 'Placeholder: describe your materials, your routine, and what you are chasing.',
  },
  {
    slug: 'film-art-direction',
    category: 'personal',
    title: 'Film & Video Art Direction',
    discipline: 'Set & Frame',
    organisation: 'Personal',
    services: ['Film Art Direction', 'Video Art Direction'],
    cover: '/images/personal-art-direction.png',
    details: ['/images/film-bts.png', '/images/detail-1.png'],
    overview: 'Placeholder: add the sets, frames, and moodboards you have directed.',
    approach: 'Placeholder: describe how a visual world gets built from a script or an idea.',
  },
  {
    slug: 'visual-experiments',
    category: 'personal',
    title: 'Visual Experiments',
    discipline: 'Play',
    organisation: 'Personal',
    services: ['Visual Experiments'],
    cover: '/images/personal-experiments.png',
    details: ['/images/personal-color-grading.png', '/images/detail-2.png'],
    overview: 'Placeholder: add the tests, studies, and happy accidents.',
    approach: 'Placeholder: describe the question each experiment started with.',
  },

  {
    slug: 'acting-showreel',
    category: 'film',
    title: 'Acting Showreel',
    discipline: 'Showreel',
    organisation: 'Film & Acting',
    services: ['Acting', 'Showreel'],
    cover: '/images/film-showreel.png',
    details: ['/images/film-short.png', '/images/film-bts.png'],
    overview:
      'Placeholder: a short note about the reel and the roles it covers. Add your video embed URL in lib/site.ts.',
    approach: 'Placeholder: describe the range of characters and performances in the reel.',
    video: '',
    featured: true,
    home: { title: 'Film', subtitle: 'Stories I get to be part of.' },
  },
  {
    slug: 'short-film-lead',
    category: 'film',
    title: 'Short Film Projects',
    discipline: 'Lead role',
    organisation: 'Film & Acting',
    services: ['Short film', 'Main actress / lead character'],
    cover: '/images/film-short.png',
    details: ['/images/film-showreel.png', '/images/film-bts.png'],
    overview:
      'Placeholder: add the film title, the character you played, and the people you made it with.',
    approach:
      'Placeholder: describe how you prepared for the role and what the character asked of you.',
    video: '',
  },
  {
    slug: 'film-stills',
    category: 'film',
    title: 'Stills & Character Highlights',
    discipline: 'Performance',
    organisation: 'Film & Acting',
    services: ['Film stills', 'Character and performance highlights'],
    cover: '/images/film-showreel.png',
    details: ['/images/film-short.png', '/images/film-bts.png'],
    overview: 'Placeholder: add stills and the performance moments you are proudest of.',
    approach: 'Placeholder: add a note on each character and the choices behind the performance.',
  },
  {
    slug: 'behind-the-scenes',
    category: 'film',
    title: 'Behind the Scenes',
    discipline: 'On set',
    organisation: 'Film & Acting',
    services: ['Behind-the-scenes photography'],
    cover: '/images/film-bts.png',
    details: ['/images/film-short.png', '/images/film-showreel.png'],
    overview: 'Placeholder: add photographs from set and a few words about the days they came from.',
    approach: 'Placeholder: describe the crew, the locations, and how the work got made.',
  },
]

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug)
}

export function getCategory(id: CategoryId) {
  return categories.find((c) => c.id === id)!
}

export function projectsIn(id: CategoryId) {
  return projects.filter((p) => p.category === id)
}

export function getNextProject(slug: string) {
  const current = getProject(slug)
  const group = current ? projectsIn(current.category) : projects
  const i = group.findIndex((p) => p.slug === slug)
  return group[(i + 1) % group.length]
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
