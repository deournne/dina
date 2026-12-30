import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { FadeUp } from '@/components/reveal'
import { TransitionLink } from '@/components/transition-link'
import { ChapterHeader } from '@/components/work/chapter-header'
import { experiences, getCategory, getProject } from '@/lib/site'

export function ProfessionalChapter() {
  const category = getCategory('professional')

  return (
    <section
      id={category.id}
      className="scroll-mt-0 bg-background px-[5vw] py-24 md:px-[3vw] md:py-40"
    >
      <ChapterHeader category={category} />

      <div className="flex flex-col gap-20 md:gap-32">
        {experiences.map((exp) => (
          <article key={exp.id} className="grid gap-10 border-t pt-8 md:grid-cols-12 md:gap-x-[3vw]">
            <FadeUp className="md:sticky md:top-28 md:col-span-4 md:self-start">
              <h3 className="text-4xl font-light tracking-tight md:text-6xl">{exp.company}</h3>
              <p className="mt-4 text-lg">{exp.role}</p>
              <p className="text-muted-foreground">{exp.period}</p>

              <p className="mb-3 mt-10 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Projects involving
              </p>
              <ul className="flex flex-wrap gap-2">
                {exp.involving.map((item) => (
                  <li key={item} className="rounded-full border px-4 py-1.5 text-sm">
                    {item}
                  </li>
                ))}
              </ul>
            </FadeUp>

            <ul className="md:col-span-8">
              {exp.projectSlugs.map((slug) => {
                const project = getProject(slug)
                if (!project) return null
                return (
                  <li key={slug} className="border-b first:border-t md:first:border-t-0">
                    <TransitionLink
                      href={`/work/${project.slug}`}
                      className="group grid grid-cols-[7rem_1fr] items-center gap-5 py-6 md:grid-cols-[14rem_1fr_auto] md:gap-8 md:py-8"
                    >
                      <span className="relative aspect-[4/3] overflow-hidden bg-muted">
                        <Image
                          src={project.cover}
                          alt={`${project.title} — placeholder thumbnail`}
                          fill
                          sizes="(min-width: 768px) 14rem, 7rem"
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-3xl font-light tracking-tight transition-transform duration-500 group-hover:translate-x-2 md:text-5xl">
                          {project.title}
                        </span>
                        <span className="mt-2 block text-muted-foreground">
                          {project.role} · {project.organisation}
                        </span>
                        <span className="mt-3 hidden text-sm text-muted-foreground md:block">
                          {project.services.join(' / ')}
                        </span>
                      </span>
                      <ArrowUpRight className="hidden size-7 shrink-0 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent md:block" />
                    </TransitionLink>
                  </li>
                )
              })}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
