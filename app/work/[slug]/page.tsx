import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Footer } from '@/components/footer'
import { ParallaxImage } from '@/components/parallax-image'
import { FadeUp } from '@/components/reveal'
import { PageTitle } from '@/components/page-title'
import { TransitionLink } from '@/components/transition-link'
import { getNextProject, getProject, projects } from '@/lib/site'

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return {}
  return {
    title: `${project.title} — Dina Fitriani`,
    description: project.discipline,
  }
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()
  const next = getNextProject(slug)

  return (
    <>
      <main className="relative z-10 bg-background pb-[8vw]">
        <PageTitle eyebrow={project.discipline} title={project.title} />

        <FadeUp className="grid gap-8 border-y px-[5vw] py-8 text-sm md:grid-cols-3 md:px-[3vw]">
          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Organisation
            </p>
            <p className="text-base">{project.organisation}</p>
          </div>
          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Services
            </p>
            <p className="text-base">{project.services.join(', ')}</p>
          </div>
          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">Based in</p>
            <p className="text-base">Indonesia</p>
          </div>
        </FadeUp>

        <div className="px-[5vw] pt-16 md:px-[3vw] md:pt-24">
          <ParallaxImage
            src={project.cover}
            alt={`${project.title} — placeholder hero image`}
            className="aspect-[4/3] w-full md:aspect-[16/9]"
            priority
          />
        </div>

        <section className="grid gap-12 px-[5vw] py-24 md:grid-cols-2 md:px-[3vw] md:py-40">
          <FadeUp>
            <h2 className="mb-6 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Overview
            </h2>
            <p className="text-2xl font-light leading-snug md:text-4xl">{project.overview}</p>
          </FadeUp>
          <FadeUp delay={0.1} className="md:pt-24">
            <h2 className="mb-6 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Approach
            </h2>
            <p className="text-lg font-light leading-relaxed text-muted-foreground md:text-xl">
              {project.approach}
            </p>
          </FadeUp>
        </section>

        <div className="grid gap-[3vw] px-[5vw] md:grid-cols-2 md:px-[3vw]">
          {project.details.map((src, i) => (
            <ParallaxImage
              key={i}
              src={src}
              alt={`${project.title} — placeholder detail ${i + 1}`}
              sizes="(min-width: 768px) 50vw, 100vw"
              amount={8}
              className="aspect-[4/5] w-full"
            />
          ))}
        </div>

        <FadeUp className="mt-24 px-[5vw] md:mt-40 md:px-[3vw]">
          <TransitionLink
            href={`/work/${next.slug}`}
            className="group flex items-end justify-between border-t pt-8"
          >
            <span>
              <span className="mb-3 block text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Next project
              </span>
              <span className="block text-[clamp(2.5rem,8vw,8rem)] font-light leading-none tracking-tight transition-transform duration-500 group-hover:translate-x-3">
                {next.title}
              </span>
            </span>
            <span className="mb-2 size-4 rounded-full bg-accent transition-transform duration-500 group-hover:scale-[3]" />
          </TransitionLink>
        </FadeUp>
      </main>
      <Footer />
    </>
  )
}
