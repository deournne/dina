import { Play } from 'lucide-react'
import { ParallaxImage } from '@/components/parallax-image'
import { TransitionLink } from '@/components/transition-link'
import { ChapterHeader } from '@/components/work/chapter-header'
import { getCategory, projectsIn } from '@/lib/site'

export function FilmChapter() {
  const category = getCategory('film')
  const items = projectsIn('film')

  return (
    <section id={category.id} className="bg-ink px-[5vw] py-24 md:px-[3vw] md:py-40">
      <ChapterHeader category={category} />

      <ul className="flex flex-col gap-10 md:gap-16">
        {items.map((p, i) => (
          <li key={p.slug}>
            <TransitionLink
              href={`/work/${p.slug}`}
              className="group relative block [&_img]:transition-transform [&_img]:duration-1000 group-hover:[&_img]:scale-105"
            >
              <ParallaxImage
                src={p.cover}
                alt={`${p.title} — placeholder film still`}
                sizes="100vw"
                amount={6}
                className="aspect-[4/3] w-full md:aspect-[21/9]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-5 md:p-10">
                <div>
                  <p className="mb-2 text-xs uppercase tracking-[0.2em] text-muted-foreground md:text-sm">
                    Reel 0{i + 1} · {p.discipline}
                  </p>
                  <h3 className="text-3xl font-light tracking-tight md:text-6xl">{p.title}</h3>
                </div>
                {p.video !== undefined && (
                  <span className="flex size-14 shrink-0 items-center justify-center rounded-full border bg-ink/40 backdrop-blur-sm transition-transform duration-500 group-hover:scale-110 md:size-20">
                    <Play className="size-5 fill-foreground md:size-7" aria-label="Watch" />
                  </span>
                )}
              </div>
            </TransitionLink>
          </li>
        ))}
      </ul>
    </section>
  )
}
