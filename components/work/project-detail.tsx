import { Footer } from '@/components/footer'
import { PageTitle } from '@/components/page-title'
import { ParallaxImage } from '@/components/parallax-image'
import { FadeUp } from '@/components/reveal'
import { NextProject } from '@/components/work/next-project'
import { VideoEmbed } from '@/components/work/video-embed'
import { getCategory, type Project } from '@/lib/site'

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">{children}</p>
  )
}

function TextPair({ project }: { project: Project }) {
  return (
    <section className="grid gap-12 px-[5vw] py-24 md:grid-cols-2 md:px-[3vw] md:py-40">
      <FadeUp>
        <h2 className="mb-6 text-xs uppercase tracking-[0.2em] text-muted-foreground">Overview</h2>
        <p className="text-2xl font-light leading-snug md:text-4xl">{project.overview}</p>
      </FadeUp>
      <FadeUp delay={0.1} className="md:pt-24">
        <h2 className="mb-6 text-xs uppercase tracking-[0.2em] text-muted-foreground">
          {project.category === 'professional'
            ? 'Approach'
            : project.category === 'personal'
              ? 'Process'
              : 'Notes'}
        </h2>
        <p className="text-lg font-light leading-relaxed text-muted-foreground md:text-xl">
          {project.approach}
        </p>
      </FadeUp>
    </section>
  )
}

function ContributionList({ title, items, empty }: { title: string; items: string[]; empty: string }) {
  return (
    <div>
      <h3 className="mb-6 text-2xl font-light tracking-tight md:text-4xl">{title}</h3>
      {items.length > 0 ? (
        <ul className="divide-y border-y">
          {items.map((item) => (
            <li key={item} className="py-4 text-lg">
              {item}
            </li>
          ))}
        </ul>
      ) : (
        <p className="border-y py-4 text-muted-foreground">{empty}</p>
      )}
    </div>
  )
}

function ProfessionalDetail({ project }: { project: Project }) {
  const contribution = project.contribution ?? { mine: [], team: [] }

  return (
    <>
      <PageTitle eyebrow={`${project.organisation} · ${project.role}`} title={project.title} />

      <FadeUp className="grid gap-8 border-y px-[5vw] py-8 text-sm md:grid-cols-4 md:px-[3vw]">
        <div>
          <Label>Organisation</Label>
          <p className="text-base">{project.organisation}</p>
        </div>
        <div>
          <Label>Role</Label>
          <p className="text-base">{project.role}</p>
        </div>
        <div>
          <Label>Period</Label>
          <p className="text-base">{project.period}</p>
        </div>
        <div>
          <Label>Areas of involvement</Label>
          <p className="text-base">{project.services.join(', ')}</p>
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

      <TextPair project={project} />

      <section className="px-[5vw] md:px-[3vw]">
        <FadeUp className="mb-10 flex items-end justify-between border-b pb-6">
          <h2 className="text-[clamp(2rem,5vw,5rem)] font-light leading-none tracking-tight">
            Who did what
          </h2>
        </FadeUp>
        <FadeUp className="grid gap-12 md:grid-cols-2 md:gap-[3vw]">
          <ContributionList
            title="Done by me"
            items={contribution.mine}
            empty="Add the work you owned on this project."
          />
          <ContributionList
            title="Done with the team"
            items={contribution.team}
            empty="Add the work that was collaborative team effort."
          />
        </FadeUp>
      </section>

      <div className="mt-24 grid gap-[3vw] px-[5vw] md:mt-40 md:grid-cols-2 md:px-[3vw]">
        {project.details.map((src, i) => (
          <ParallaxImage
            key={src + i}
            src={src}
            alt={`${project.title} — placeholder detail ${i + 1}`}
            sizes="(min-width: 768px) 50vw, 100vw"
            amount={8}
            className="aspect-[4/5] w-full"
          />
        ))}
      </div>
    </>
  )
}

function PersonalDetail({ project }: { project: Project }) {
  const [first, second] = project.details

  return (
    <>
      <PageTitle eyebrow={`Personal Practice · ${project.discipline}`} title={project.title} />

      <FadeUp className="flex flex-wrap gap-2 px-[5vw] pb-16 md:px-[3vw] md:pb-24">
        {project.services.map((s) => (
          <span key={s} className="rounded-full border px-4 py-1.5 text-sm">
            {s}
          </span>
        ))}
      </FadeUp>

      <div className="grid gap-[3vw] px-[5vw] md:grid-cols-12 md:px-[3vw]">
        <ParallaxImage
          src={project.cover}
          alt={`${project.title} — placeholder cover`}
          sizes="(min-width: 768px) 60vw, 100vw"
          priority
          className="aspect-[4/5] w-full md:col-span-7"
        />
        <ParallaxImage
          src={first}
          alt={`${project.title} — placeholder detail 1`}
          sizes="(min-width: 768px) 33vw, 100vw"
          amount={8}
          className="aspect-square w-full md:col-span-4 md:col-start-9 md:mt-40"
        />
      </div>

      <TextPair project={project} />

      <div className="grid gap-[3vw] px-[5vw] md:grid-cols-12 md:px-[3vw]">
        <ParallaxImage
          src={second}
          alt={`${project.title} — placeholder detail 2`}
          sizes="(min-width: 768px) 80vw, 100vw"
          amount={8}
          className="aspect-[16/10] w-full md:col-span-9 md:col-start-3"
        />
      </div>
    </>
  )
}

function FilmDetail({ project }: { project: Project }) {
  return (
    <>
      <PageTitle eyebrow={`Film & Acting · ${project.discipline}`} title={project.title} />

      <div className="px-[5vw] md:px-[3vw]">
        {project.video !== undefined ? (
          <VideoEmbed src={project.video} poster={project.cover} title={project.title} />
        ) : (
          <ParallaxImage
            src={project.cover}
            alt={`${project.title} — placeholder film still`}
            priority
            className="aspect-[4/3] w-full md:aspect-[21/9]"
          />
        )}
      </div>

      <FadeUp className="mt-8 flex flex-wrap gap-2 px-[5vw] md:px-[3vw]">
        {project.services.map((s) => (
          <span key={s} className="rounded-full border px-4 py-1.5 text-sm">
            {s}
          </span>
        ))}
      </FadeUp>

      <TextPair project={project} />

      <div className="flex flex-col gap-[3vw] px-[5vw] md:px-[3vw]">
        {project.details.map((src, i) => (
          <ParallaxImage
            key={src + i}
            src={src}
            alt={`${project.title} — placeholder still ${i + 1}`}
            amount={6}
            className="aspect-[4/3] w-full md:aspect-[21/9]"
          />
        ))}
      </div>
    </>
  )
}

export function ProjectDetail({ project, next }: { project: Project; next: Project }) {
  const category = getCategory(project.category)

  return (
    <>
      <main
        className={`relative z-10 pb-[8vw] ${project.category === 'film' ? 'bg-ink' : 'bg-background'}`}
        aria-label={category.label}
      >
        {project.category === 'professional' && <ProfessionalDetail project={project} />}
        {project.category === 'personal' && <PersonalDetail project={project} />}
        {project.category === 'film' && <FilmDetail project={project} />}
        <NextProject next={next} />
      </main>
      <Footer />
    </>
  )
}
