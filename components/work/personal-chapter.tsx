import { ParallaxImage } from '@/components/parallax-image'
import { TransitionLink } from '@/components/transition-link'
import { ChapterHeader } from '@/components/work/chapter-header'
import { getCategory, projectsIn } from '@/lib/site'

// Static class strings so Tailwind can see them. Extra projects wrap around and reuse these.
const layouts = [
  { cell: 'md:col-span-5 md:col-start-1', image: 'aspect-[4/5]' },
  { cell: 'md:col-span-6 md:col-start-7 md:mt-40', image: 'aspect-[3/2]' },
  { cell: 'md:col-span-4 md:col-start-2', image: 'aspect-square' },
  { cell: 'md:col-span-7 md:col-start-6 md:mt-24', image: 'aspect-[16/10]' },
  { cell: 'md:col-span-6 md:col-start-1', image: 'aspect-[21/10]' },
  { cell: 'md:col-span-4 md:col-start-8 md:mt-32', image: 'aspect-[3/4]' },
]

export function PersonalChapter() {
  const category = getCategory('personal')
  const items = projectsIn('personal')

  return (
    <section id={category.id} className="bg-muted px-[5vw] py-24 md:px-[3vw] md:py-40">
      <ChapterHeader category={category} />

      <ul className="grid gap-x-[3vw] gap-y-16 md:grid-cols-12 md:gap-y-12">
        {items.map((p, i) => {
          const layout = layouts[i % layouts.length]
          return (
            <li key={p.slug} className={`md:self-start ${layout.cell}`}>
              <TransitionLink
                href={`/work/${p.slug}`}
                className="group block [&_img]:transition-transform [&_img]:duration-1000 group-hover:[&_img]:scale-105"
              >
                <ParallaxImage
                  src={p.cover}
                  alt={`${p.title} — placeholder cover`}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  amount={7}
                  className={`w-full ${layout.image}`}
                />
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <h3 className="text-2xl font-light tracking-tight transition-transform duration-500 group-hover:translate-x-2 md:text-4xl">
                    {p.title}
                  </h3>
                  <span className="shrink-0 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    02.{i + 1}
                  </span>
                </div>
                <p className="mt-1 text-muted-foreground">{p.discipline}</p>
              </TransitionLink>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
