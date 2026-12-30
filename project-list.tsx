'use client'

import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { FadeUp } from '@/components/reveal'
import { ParallaxImage } from '@/components/parallax-image'
import { TransitionLink } from '@/components/transition-link'
import { projects } from '@/lib/site'
import { cn } from '@/lib/utils'

export function ProjectList({ heading = true }: { heading?: boolean }) {
  const [hovered, setHovered] = useState<string | null>(null)

  return (
    <section className="px-[5vw] py-20 md:px-[3vw] md:py-32">
      {heading && (
        <FadeUp className="mb-12 flex items-end justify-between border-b pb-6 md:mb-20">
          <h2 className="text-[clamp(2.5rem,7vw,7rem)] font-light leading-none tracking-tight">
            A LITTLE BIT OF EVERYTHING
          </h2>
          <TransitionLink
            href="/work"
            className="hidden items-center gap-2 text-base hover:text-accent md:flex"
          >
            All work <ArrowUpRight className="size-4" />
          </TransitionLink>
        </FadeUp>
      )}

      <ul className="grid gap-x-[3vw] gap-y-20 md:grid-cols-2">
        {projects.filter((p) => p.featured).map((p, i) => (
          <li key={p.slug} className={cn(i % 2 === 1 && 'md:mt-40')}>
            <TransitionLink
              href={`/work/${p.slug}`}
              onMouseEnter={() => setHovered(p.slug)}
              onMouseLeave={() => setHovered(null)}
              className={cn(
                'group block transition-opacity duration-500',
                hovered && hovered !== p.slug && 'opacity-40',
              )}
            >
              <ParallaxImage
                src={p.cover}
                alt={`${p.title} — placeholder cover image`}
                sizes="(min-width: 768px) 50vw, 100vw"
                amount={8}
                className={cn('aspect-[4/5] w-full', p.slug === 'color-grading' && '[&_img]:object-contain')}
              />
              <div className="mt-5 flex items-start justify-between gap-6">
                <div>
                  <h3 className="text-3xl font-light tracking-tight md:text-5xl">{p.home?.title ?? p.title}</h3>
                  <p className="mt-2 text-muted-foreground">{p.home?.subtitle ?? p.discipline}</p>
                </div>
                <ArrowUpRight className="mt-2 size-6 shrink-0 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent" />
              </div>
            </TransitionLink>
          </li>
        ))}
      </ul>
    </section>
  )
}
